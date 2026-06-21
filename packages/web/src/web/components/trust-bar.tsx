import { ShieldCheck, Truck, Star, Palette, CreditCard } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, label: "Pagamento Seguro" },
  { icon: Truck, label: "Envio p/ Todo Brasil" },
  { icon: Star, label: "Clientes Satisfeitos" },
  { icon: Palette, label: "Arte Exclusiva" },
  { icon: CreditCard, label: "Parcelamento Fácil" },
];

export function TrustBar() {
  return (
    <section className="border-y border-beige bg-white/60">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {ITEMS.map((it) => (
          <div key={it.label} className="flex items-center gap-2.5 justify-center sm:justify-start">
            <span className="grid place-items-center h-9 w-9 rounded-full bg-green/10 text-green-deep shrink-0">
              <it.icon size={18} />
            </span>
            <span className="text-sm font-medium text-ink-soft">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
