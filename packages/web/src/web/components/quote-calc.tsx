import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { Calculator } from "lucide-react";
import { api } from "../lib/api";
import { brl } from "../lib/site";

type Product = {
  id: string;
  name: string;
  basePrice: number;
  sizes: { label: string; multiplier: number }[];
};

export function QuoteCalc() {
  const { data } = useQuery({
    queryKey: ["products"],
    queryFn: async () => (await api.products.$get()).json(),
  });
  const products: Product[] = (data?.products ?? []) as Product[];

  const [productId, setProductId] = useState("");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (products.length && !productId) {
      setProductId(products[0].id);
      setSize(products[0].sizes[0].label);
    }
  }, [products, productId]);

  const product = products.find((p) => p.id === productId);
  const sizeObj = product?.sizes.find((s) => s.label === size) ?? product?.sizes[0];
  const total = product ? Math.round(product.basePrice * (sizeObj?.multiplier ?? 1) * qty * 100) / 100 : 0;

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] bg-gradient-to-br from-turquoise to-turquoise-deep p-8 sm:p-12 text-white shadow-soft-lg"
        >
          <div className="flex items-center gap-2 text-white/90">
            <Calculator size={20} />
            <span className="text-sm font-bold uppercase tracking-wider">Orçamento rápido</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl text-white">Calcule seu pedido</h2>

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-white/80">Produto</label>
              <select
                value={productId}
                onChange={(e) => {
                  setProductId(e.target.value);
                  const p = products.find((x) => x.id === e.target.value);
                  if (p) setSize(p.sizes[0].label);
                }}
                className="mt-1.5 w-full rounded-2xl bg-white text-ink px-4 py-3 text-sm outline-none"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-white/80">Tamanho</label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="mt-1.5 w-full rounded-2xl bg-white text-ink px-4 py-3 text-sm outline-none"
              >
                {product?.sizes.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-white/80">Quantidade</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-2xl bg-white text-ink px-4 py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-white/15 backdrop-blur p-5">
            <div>
              <p className="text-sm text-white/80">Valor estimado</p>
              <p className="text-4xl font-display">{brl(total)}</p>
              <p className="text-sm text-white/80">ou 6x de {brl(total / 6)} sem juros</p>
            </div>
            <a
              href="#produtos"
              className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-turquoise-deep hover:scale-[1.03] transition-all"
            >
              Comprar agora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
