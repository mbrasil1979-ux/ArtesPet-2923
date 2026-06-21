// Catálogo de produtos — preços base em BRL. Editável aqui.
export type ProductSizeOption = { label: string; multiplier: number };

export type Product = {
  id: string;
  name: string;
  description: string;
  basePrice: number; // preço base (tamanho padrão)
  image: string;
  category: string;
  sizes: ProductSizeOption[];
};

export const PRODUCTS: Product[] = [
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

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function calcPrice(productId: string, sizeLabel: string, qty: number): number {
  const p = getProduct(productId);
  if (!p) return 0;
  const size = p.sizes.find((s) => s.label === sizeLabel) ?? p.sizes[0];
  return Math.round(p.basePrice * size.multiplier * qty * 100) / 100;
}
