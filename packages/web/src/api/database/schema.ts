import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

/**
 * Orders / Pedidos — created when a customer submits the photo upload form
 * or completes a checkout. Tracks the full lifecycle status.
 */
export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  // public tracking code shown to customer (e.g. PA-XK29Q)
  code: text("code").notNull().unique(),

  // customer
  customerName: text("customer_name"),
  customerEmail: text("customer_email"),
  customerPhone: text("customer_phone"),

  // pet info
  petName: text("pet_name"),
  petBreed: text("pet_breed"),
  petAge: text("pet_age"),
  notes: text("notes"),

  // uploaded photo (Tigris key)
  photoKey: text("photo_key"),

  // product
  productId: text("product_id"),
  productName: text("product_name"),
  productSize: text("product_size"),
  quantity: integer("quantity").default(1),
  totalAmount: real("total_amount").default(0),

  // shipping
  address: text("address"),

  // status lifecycle:
  // foto_recebida -> arte_producao -> aguardando_aprovacao -> producao -> enviado
  status: text("status").notNull().default("foto_recebida"),

  // payment
  paymentStatus: text("payment_status").notNull().default("pendente"), // pendente | pago | falhou
  paymentMethod: text("payment_method"), // pix | cartao | boleto
  mpPreferenceId: text("mp_preference_id"),

  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Gallery — example artworks shown on the site, filterable by category.
 */
export const gallery = sqliteTable("gallery", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(), // cachorros | gatos | quadros | canecas | almofadas | outros
  featured: integer("featured", { mode: "boolean" }).default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Testimonials — customer reviews shown in the carousel.
 */
export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  customerName: text("customer_name").notNull(),
  customerPhoto: text("customer_photo"),
  petPhoto: text("pet_photo"),
  rating: integer("rating").notNull().default(5),
  review: text("review").notNull(),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Leads — captured email/phone for marketing follow-up.
 */
export const leads = sqliteTable("leads", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name"),
  email: text("email"),
  phone: text("phone"),
  source: text("source").default("site"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * Products — customizable product catalog.
 */
export const products = sqliteTable("products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  basePrice: real("base_price").notNull(),
  image: text("image"),
  category: text("category").notNull(), // quadros | canecas | almofadas | outros
  active: integer("active", { mode: "boolean" }).default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/**
 * ProductSizes — size options for each product with price multipliers.
 */
export const productSizes = sqliteTable("product_sizes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  productId: text("product_id").notNull(),
  label: text("label").notNull(),
  multiplier: real("multiplier").notNull().default(1),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
