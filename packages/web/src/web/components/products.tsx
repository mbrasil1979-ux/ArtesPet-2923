import { useState } from "react";
import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { ShoppingBag } from "lucide-react";
import { api } from "../lib/api";
import { brl } from "../lib/site";
import { SectionHeading } from "./section-heading";
import { CheckoutModal } from "./checkout-modal";

type Product = {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  image: string;
  sizes: { label: string; multiplier: number }[];
};

export function Products() {
  const [selected, setSelected] = useState<Product | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => (await api.products.$get()).json(),
  });

  const products: Product[] = (data?.products ?? []) as Product[];

  return (
    <section id="produtos" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Loja"
          title="Escolha seu Produto"
          subtitle="Eternize seu pet no formato que você mais ama."
        />

        {isLoading ? (
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 rounded-3xl bg-beige/40 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group rounded-3xl bg-white border border-beige shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-yellow/20 to-turquoise/20">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed flex-1">{p.description}</p>
                  <div className="mt-4">
                    <p className="text-2xl font-display text-turquoise-deep">{brl(p.basePrice)}</p>
                    <p className="text-xs text-ink-soft">ou 6x de {brl(p.basePrice / 6)} sem juros</p>
                  </div>
                  <button
                    onClick={() => setSelected(p)}
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-turquoise px-6 py-3 text-sm font-semibold text-white hover:bg-turquoise-deep transition-all"
                  >
                    <ShoppingBag size={16} /> Comprar
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <CheckoutModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
