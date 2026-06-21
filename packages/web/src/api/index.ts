import { Hono } from "hono";
import { cors } from "hono/cors";
import { eq, desc } from "drizzle-orm";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { db } from "./database";
import * as schema from "./database/schema";
import { s3, S3_BUCKET } from "./lib/s3";
import { PRODUCTS, calcPrice, getProduct } from "./lib/products";

// gera código público de rastreio: PA-XXXXX
function genCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `PA-${s}`;
}

const STATUS_FLOW = [
  "foto_recebida",
  "arte_producao",
  "aguardando_aprovacao",
  "producao",
  "enviado",
] as const;

const app = new Hono()
  .basePath("api")
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true, exposeHeaders: ["set-auth-token"] }))
  .get("/health", (c) => c.json({ status: "ok" }, 200))

  // ---------- Catálogo ----------
  .get("/products", (c) => c.json({ products: PRODUCTS }, 200))
  .post("/quote", async (c) => {
    const { productId, size, quantity } = await c.req.json();
    const price = calcPrice(productId, size, Number(quantity) || 1);
    return c.json({ price }, 200);
  })

  // ---------- Galeria ----------
  .get("/gallery", async (c) => {
    const items = await db
      .select()
      .from(schema.gallery)
      .orderBy(schema.gallery.sortOrder);
    return c.json({ items }, 200);
  })

  // ---------- Depoimentos ----------
  .get("/testimonials", async (c) => {
    const items = await db
      .select()
      .from(schema.testimonials)
      .orderBy(schema.testimonials.sortOrder);
    return c.json({ items }, 200);
  })

  // ---------- Upload (presigned) ----------
  .post("/upload/presign", async (c) => {
    const { filename, contentType } = await c.req.json();
    const safe = String(filename || "foto").replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `pets/${Date.now()}-${safe}`;
    const url = await getSignedUrl(
      s3,
      new PutObjectCommand({ Bucket: S3_BUCKET, Key: key, ContentType: contentType }),
      { expiresIn: 600 }
    );
    const publicUrl = `${process.env.S3_ENDPOINT}/${S3_BUCKET}/${key}`;
    return c.json({ url, key, publicUrl }, 200);
  })

  // ---------- Submissão de foto (cria pedido em foto_recebida) ----------
  .post("/orders/submit-photo", async (c) => {
    const b = await c.req.json();
    const code = genCode();
    const [order] = await db
      .insert(schema.orders)
      .values({
        code,
        customerName: b.customerName ?? null,
        customerEmail: b.customerEmail ?? null,
        customerPhone: b.customerPhone ?? null,
        petName: b.petName ?? null,
        petBreed: b.petBreed ?? null,
        petAge: b.petAge ?? null,
        notes: b.notes ?? null,
        photoKey: b.photoKey ?? null,
        status: "foto_recebida",
      })
      .returning();
    // captura lead
    if (b.customerEmail || b.customerPhone) {
      await db.insert(schema.leads).values({
        name: b.customerName ?? null,
        email: b.customerEmail ?? null,
        phone: b.customerPhone ?? null,
        source: "upload",
      });
    }
    return c.json({ order }, 201);
  })

  // ---------- Status do pedido (rastreio público) ----------
  .get("/orders/:code", async (c) => {
    const code = c.req.param("code");
    const [order] = await db
      .select()
      .from(schema.orders)
      .where(eq(schema.orders.code, code.toUpperCase()));
    if (!order) return c.json({ error: "Pedido não encontrado" }, 404);
    const stepIndex = STATUS_FLOW.indexOf(order.status as any);
    return c.json({ order, flow: STATUS_FLOW, stepIndex }, 200);
  })

  // ---------- Checkout (Mercado Pago Checkout Pro) ----------
  .post("/checkout", async (c) => {
    const b = await c.req.json();
    const product = getProduct(b.productId);
    if (!product) return c.json({ error: "Produto inválido" }, 400);
    const qty = Number(b.quantity) || 1;
    const total = calcPrice(b.productId, b.size, qty);

    const code = genCode();
    const [order] = await db
      .insert(schema.orders)
      .values({
        code,
        customerName: b.customerName ?? null,
        customerEmail: b.customerEmail ?? null,
        customerPhone: b.customerPhone ?? null,
        address: b.address ?? null,
        petName: b.petName ?? null,
        notes: b.notes ?? null,
        photoKey: b.photoKey ?? null,
        productId: product.id,
        productName: product.name,
        productSize: b.size ?? null,
        quantity: qty,
        totalAmount: total,
        status: "foto_recebida",
        paymentStatus: "pendente",
      })
      .returning();

    if (b.customerEmail || b.customerPhone) {
      await db.insert(schema.leads).values({
        name: b.customerName ?? null,
        email: b.customerEmail ?? null,
        phone: b.customerPhone ?? null,
        source: "checkout",
      });
    }

    const mpToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    const baseUrl = (process.env.WEBSITE_URL || "").replace(/\/$/, "");

    // Se Mercado Pago não estiver configurado, retorna pedido para fallback WhatsApp
    if (!mpToken) {
      return c.json({ order, checkoutUrl: null, configured: false }, 200);
    }

    try {
      const pref = {
        items: [
          {
            title: `${product.name} (${b.size})`,
            quantity: qty,
            unit_price: Math.round((total / qty) * 100) / 100,
            currency_id: "BRL",
          },
        ],
        payer: {
          name: b.customerName ?? undefined,
          email: b.customerEmail ?? undefined,
        },
        external_reference: order.code,
        back_urls: {
          success: `${baseUrl}/sucesso?code=${order.code}`,
          failure: `${baseUrl}/?pagamento=falhou`,
          pending: `${baseUrl}/sucesso?code=${order.code}`,
        },
        auto_return: "approved",
      };

      const res = await fetch("https://api.mercadopago.com/checkout/preferences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${mpToken}`,
        },
        body: JSON.stringify(pref),
      });
      const data: any = await res.json();
      if (!res.ok) {
        console.error("[mercadopago] erro:", data);
        return c.json({ order, checkoutUrl: null, configured: false }, 200);
      }
      await db
        .update(schema.orders)
        .set({ mpPreferenceId: data.id })
        .where(eq(schema.orders.id, order.id));
      return c.json({ order, checkoutUrl: data.init_point, configured: true }, 200);
    } catch (e) {
      console.error("[mercadopago] exceção:", e);
      return c.json({ order, checkoutUrl: null, configured: false }, 200);
    }
  })

  // ---------- Captura de lead ----------
  .post("/leads", async (c) => {
    const b = await c.req.json();
    await db.insert(schema.leads).values({
      name: b.name ?? null,
      email: b.email ?? null,
      phone: b.phone ?? null,
      source: b.source ?? "site",
    });
    return c.json({ ok: true }, 201);
  })

  // ---------- PRODUTOS (dinâmico do BD) ----------
  .get("/products-db", async (c) => {
    const products = await db.select().from(schema.products).where(eq(schema.products.active, true));
    const result = [];
    for (const p of products) {
      const sizes = await db
        .select()
        .from(schema.productSizes)
        .where(eq(schema.productSizes.productId, p.id));
      result.push({
        id: p.id,
        name: p.name,
        description: p.description,
        basePrice: p.basePrice,
        image: p.image,
        category: p.category,
        sizes: sizes.map(s => ({ label: s.label, multiplier: s.multiplier })),
      });
    }
    return c.json({ products: result }, 200);
  })

  // ---------- ADMIN: Autenticação ----------
  .post("/admin/auth", async (c) => {
    const { password } = await c.req.json();
    const adminPass = process.env.ADMIN_PASSWORD || "artepets123";
    if (password === adminPass) {
      // gera token simples (em produção usar JWT)
      const token = btoa(`${Date.now()}`);
      return c.json({ ok: true, token }, 200);
    }
    return c.json({ ok: false, error: "Senha inválida" }, 401);
  })

  // ---------- ADMIN: Listar pedidos ----------
  .get("/admin/orders", async (c) => {
    const token = c.req.header("x-admin-token");
    // validação básica: apenas verifica se token existe (está em base64)
    if (!token) {
      return c.json({ error: "Não autenticado" }, 401);
    }
    const orders = await db
      .select()
      .from(schema.orders)
      .orderBy(desc(schema.orders.createdAt));
    return c.json({ orders }, 200);
  })

  // ---------- ADMIN: Atualizar status do pedido ----------
  .patch("/admin/orders/:id", async (c) => {
    const token = c.req.header("x-admin-token");
    if (!token) {
      return c.json({ error: "Não autenticado" }, 401);
    }
    const id = Number(c.req.param("id"));
    const { status, paymentStatus } = await c.req.json();
    
    // validar status
    if (status && !STATUS_FLOW.includes(status)) {
      return c.json({ error: "Status inválido" }, 400);
    }
    
    const updates: any = {};
    if (status) updates.status = status;
    if (paymentStatus) updates.paymentStatus = paymentStatus;
    if (Object.keys(updates).length === 0) {
      return c.json({ error: "Nenhum campo para atualizar" }, 400);
    }
    
    const [order] = await db
      .update(schema.orders)
      .set(updates)
      .where(eq(schema.orders.id, id))
      .returning();
    
    if (!order) return c.json({ error: "Pedido não encontrado" }, 404);
    return c.json({ order }, 200);
  })

  // ---------- ADMIN: Gerenciar Produtos ----------
  .get("/admin/products", async (c) => {
    const token = c.req.header("x-admin-token");
    if (!token) {
      return c.json({ error: "Não autenticado" }, 401);
    }
    const products = await db
      .select()
      .from(schema.products)
      .orderBy(schema.products.sortOrder);
    const result = [];
    for (const p of products) {
      const sizes = await db
        .select()
        .from(schema.productSizes)
        .where(eq(schema.productSizes.productId, p.id))
        .orderBy(schema.productSizes.sortOrder);
      result.push({
        ...p,
        sizes,
      });
    }
    return c.json({ products: result }, 200);
  })

  .post("/admin/products", async (c) => {
    const token = c.req.header("x-admin-token");
    if (!token) {
      return c.json({ error: "Não autenticado" }, 401);
    }
    const b = await c.req.json();
    const { id, name, description, basePrice, image, category, sizes } = b;
    
    if (!id || !name || !basePrice) {
      return c.json({ error: "Campos obrigatórios: id, name, basePrice" }, 400);
    }

    // check if product exists
    const existing = await db.query.products.findFirst({
      where: eq(schema.products.id, id),
    });
    if (existing) {
      return c.json({ error: "Produto com este ID já existe" }, 400);
    }

    // insert product
    const [product] = await db
      .insert(schema.products)
      .values({
        id,
        name,
        description: description || "",
        basePrice,
        image: image || null,
        category: category || "outros",
        active: true,
        sortOrder: 0,
      })
      .returning();

    // insert sizes
    const sizeRecords = [];
    if (Array.isArray(sizes) && sizes.length > 0) {
      for (let i = 0; i < sizes.length; i++) {
        const size = sizes[i];
        const [inserted] = await db
          .insert(schema.productSizes)
          .values({
            productId: id,
            label: size.label,
            multiplier: size.multiplier || 1,
            sortOrder: i,
          })
          .returning();
        sizeRecords.push(inserted);
      }
    }

    return c.json({ product: { ...product, sizes: sizeRecords } }, 201);
  })

  .patch("/admin/products/:id", async (c) => {
    const token = c.req.header("x-admin-token");
    if (!token) {
      return c.json({ error: "Não autenticado" }, 401);
    }
    const id = c.req.param("id");
    const b = await c.req.json();
    const { name, description, basePrice, image, category, active, sizes } = b;

    const updates: any = {};
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (basePrice !== undefined) updates.basePrice = basePrice;
    if (image !== undefined) updates.image = image;
    if (category !== undefined) updates.category = category;
    if (active !== undefined) updates.active = active;
    updates.updatedAt = new Date();

    if (Object.keys(updates).length === 1) {
      // only updatedAt
      return c.json({ error: "Nenhum campo para atualizar" }, 400);
    }

    const [product] = await db
      .update(schema.products)
      .set(updates)
      .where(eq(schema.products.id, id))
      .returning();

    if (!product) {
      return c.json({ error: "Produto não encontrado" }, 404);
    }

    // update sizes if provided
    if (Array.isArray(sizes)) {
      // delete old sizes
      await db
        .delete(schema.productSizes)
        .where(eq(schema.productSizes.productId, id));
      
      // insert new sizes
      for (let i = 0; i < sizes.length; i++) {
        const size = sizes[i];
        await db.insert(schema.productSizes).values({
          productId: id,
          label: size.label,
          multiplier: size.multiplier || 1,
          sortOrder: i,
        });
      }
    }

    // get updated product with sizes
    const updatedSizes = await db
      .select()
      .from(schema.productSizes)
      .where(eq(schema.productSizes.productId, id));

    return c.json({ product: { ...product, sizes: updatedSizes } }, 200);
  })

  .delete("/admin/products/:id", async (c) => {
    const token = c.req.header("x-admin-token");
    if (!token) {
      return c.json({ error: "Não autenticado" }, 401);
    }
    const id = c.req.param("id");

    // soft delete: set active=false
    const [product] = await db
      .update(schema.products)
      .set({ active: false, updatedAt: new Date() })
      .where(eq(schema.products.id, id))
      .returning();

    if (!product) {
      return c.json({ error: "Produto não encontrado" }, 404);
    }

    return c.json({ ok: true, product }, 200);
  });

export type AppType = typeof app;
export default app;
