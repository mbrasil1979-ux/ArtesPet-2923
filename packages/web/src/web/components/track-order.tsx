import { useState } from "react";
import { motion } from "motion/react";
import { Search, Loader2 } from "lucide-react";
import { useLocation } from "wouter";

export function TrackOrder() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [, navigate] = useLocation();

  function go() {
    if (!code.trim()) return;
    setLoading(true);
    navigate(`/pedido/${code.trim().toUpperCase()}`);
  }

  return (
    <section id="rastreio" className="py-16">
      <div className="mx-auto max-w-[700px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white border border-beige shadow-soft p-7 sm:p-9 text-center"
        >
          <h3 className="text-2xl">Acompanhe seu pedido</h3>
          <p className="mt-2 text-ink-soft">
            Digite o código que você recebeu (ex: PA-XK29Q) para ver o status em tempo real.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && go()}
              placeholder="PA-XXXXX"
              className="flex-1 rounded-full bg-cream/60 border border-beige px-5 py-3.5 text-center sm:text-left outline-none focus:border-green tracking-wide"
            />
            <button
              onClick={go}
              disabled={loading || !code.trim()}
              className="rounded-full bg-green px-7 py-3.5 font-semibold text-white hover:bg-green-deep transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
              Rastrear
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
