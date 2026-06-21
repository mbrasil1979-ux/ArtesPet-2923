import { db } from "./index";
import * as schema from "./schema";
import { eq } from "drizzle-orm";

export async function seedProducts() {
  const productsData = [
    {
      id: "quadro",
      name: "Quadro Personalizado",
      description: "Ilustração exclusiva do seu pet impressa em canvas premium com moldura.",
      basePrice: 149.9,
      image: "/gallery/frame-1.png",
      category: "quadros",
      sizes: [
        { label: "20x30 cm", multiplier: 1 },
        { label: "30x40 cm", multiplier: 1.4 },
        { label: "40x60 cm", multiplier: 1.9 },
      ],
    },
    {
      id: "caneca",
      name: "Caneca Personalizada",
      description: "Caneca de cerâmica com a arte do seu melhor amigo. 325ml.",
      basePrice: 59.9,
      image: "/gallery/mug-1.png",
      category: "canecas",
      sizes: [
        { label: "Padrão 325ml", multiplier: 1 },
        { label: "Mágica 325ml", multiplier: 1.3 },
      ],
    },
    {
      id: "almofada",
      name: "Almofada Personalizada",
      description: "Almofada macia e aconchegante com a ilustração do seu pet.",
      basePrice: 89.9,
      image: "/gallery/pillow-1.png",
      category: "almofadas",
      sizes: [
        { label: "30x30 cm", multiplier: 1 },
        { label: "40x40 cm", multiplier: 1.3 },
      ],
    },
    {
      id: "poster",
      name: "Pôster Personalizado",
      description: "Impressão de alta qualidade em papel fotográfico premium.",
      basePrice: 69.9,
      image: "/products/poster.png",
      category: "quadros",
      sizes: [
        { label: "A3", multiplier: 1 },
        { label: "A2", multiplier: 1.5 },
      ],
    },
    {
      id: "camiseta",
      name: "Camiseta Personalizada",
      description: "Camiseta 100% algodão com a arte exclusiva do seu pet estampada.",
      basePrice: 79.9,
      image: "/products/tshirt.png",
      category: "outros",
      sizes: [
        { label: "P", multiplier: 1 },
        { label: "M", multiplier: 1 },
        { label: "G", multiplier: 1 },
        { label: "GG", multiplier: 1.1 },
      ],
    },
  ];

  for (const p of productsData) {
    // check if product exists
    const existing = await db.query.products.findFirst({
      where: eq(schema.products.id, p.id),
    });

    if (!existing) {
      // insert product
      await db.insert(schema.products).values({
        id: p.id,
        name: p.name,
        description: p.description,
        basePrice: p.basePrice,
        image: p.image,
        category: p.category,
        active: true,
        sortOrder: productsData.indexOf(p),
      });

      // insert sizes
      for (let i = 0; i < p.sizes.length; i++) {
        const size = p.sizes[i];
        await db.insert(schema.productSizes).values({
          productId: p.id,
          label: size.label,
          multiplier: size.multiplier,
          sortOrder: i,
        });
      }
      console.log(`Seeded product: ${p.name}`);
    }
  }
}

// Run seed
seedProducts()
  .then(() => {
    console.log("Seed completed");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
