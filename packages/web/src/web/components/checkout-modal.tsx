import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useMutation } from "@tanstack/react-query";
import { X, ShieldCheck, Loader2 } from "lucide-react";
import { api } from "../lib/api";
import { brl, whatsappLink, SITE } from "../lib/site";

type Product = {
  id: string;
  name: string;
  basePrice: number;
  image: string;
  sizes: { label: string; multiplier: number }[];
};

export function CheckoutModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  const selectedSize = size || product?.sizes[0]?.label || "";
  const sizeObj = product?.sizes.find((s) => s.label === selectedSize) ?? product?.sizes[0];
  const total = product ? Math.round(product.basePrice * (sizeObj?.multiplier ?? 1) * qty * 100) / 100 : 0;

  const checkout = useMutation({
    mutationFn: async () => {
      const res = await api.checkout.$post({
        json: {
          productId: product!.id,
          size: selectedSize,
          quantity: qty,
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
          address: form.address,
        },
      });
      return res.json();
    },
    onSuccess: (data: any) => {
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        // fallback WhatsApp
        const msg = `Olá! Quero comprar: ${product!.name} (${selectedSize}) x${qty} — ${brl(total)}. Pedido: ${data.order?.code}`;
        window.open(whatsappLink(msg), "_blank");
      }
    },
  });

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink/70 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-cream rounded-3xl shadow-soft-lg my-8 overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 grid place-items-center h-9 w-9 rounded-full bg-white/90 text-ink shadow-soft"
            >
              <X size={18} />
            </button>

            <div className="flex gap-4 p-5 bg-white border-b border-beige">
              <img src={product.image} alt={product.name} className="h-20 w-20 rounded-2xl object-cover" />
              <div>
                <h3 className="text-lg leading-tight">{product.name}</h3>
                <p className="mt-1 text-2xl font-display text-turquoise-deep">{brl(total)}</p>
                <p className="text-xs text-ink-soft">ou 6x de {brl(total / 6)} sem juros</p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* tamanho */}
              <div>
                <label className="text-sm font-semibold">Tamanho / Opção</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => setSize(s.label)}
                      className={`rounded-full px-4 py-2 text-sm font-medium border transition-all ${
                        selectedSize === s.label
                          ? "bg-turquoise text-white border-turquoise"
                          : "bg-white text-ink-soft border-beige"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* quantidade */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold">Quantidade</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid place-items-center h-8 w-8 rounded-full bg-white border border-beige text-lg"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="grid place-items-center h-8 w-8 rounded-full bg-white border border-beige text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* dados */}
              <div className="grid gap-2.5 pt-1">
                <input
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-2xl bg-white border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                />
                <input
                  placeholder="E-mail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-2xl bg-white border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                />
                <input
                  placeholder="WhatsApp / Telefone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-2xl bg-white border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                />
                <input
                  placeholder="Endereço de entrega"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="rounded-2xl bg-white border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                />
              </div>

              <button
                disabled={checkout.isPending || !form.name || !form.email}
                onClick={() => checkout.mutate()}
                className="w-full rounded-full bg-turquoise px-6 py-4 text-base font-semibold text-white shadow-soft hover:bg-turquoise-deep transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {checkout.isPending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Processando...
                  </>
                ) : (
                  <>Finalizar Compra • {brl(total)}</>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-ink-soft">
                <ShieldCheck size={14} className="text-turquoise-deep" />
                Pagamento seguro via Mercado Pago • PIX, Cartão e Boleto
              </p>
              <p className="text-center text-[11px] text-ink-soft/70">
                Após a compra você poderá enviar a foto do seu pet.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
