import { Link, useSearch } from "wouter";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  const search = useSearch();
  const code = new URLSearchParams(search).get("code");

  return (
    <div className="min-h-screen bg-cream grid place-items-center px-5 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full rounded-[2rem] bg-white border border-beige shadow-soft p-9 text-center"
      >
        <img src="/logo.png" alt="ArtePets" className="h-10 w-auto object-contain mx-auto" />
        <CheckCircle2 size={64} className="mx-auto mt-6 text-green" />
        <h1 className="mt-5 text-3xl">Pagamento confirmado! 🎉</h1>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Obrigado pela sua compra. Agora é só enviar a foto do seu pet para começarmos a arte.
        </p>

        {code && (
          <div className="mt-5 rounded-2xl bg-cream-deep px-6 py-3">
            <span className="text-sm text-ink-soft">Código do pedido</span>
            <p className="text-2xl font-display text-green-deep tracking-wide">{code}</p>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3">
          <Link
            to="/#enviar-foto"
            className="rounded-full bg-green px-7 py-3.5 text-sm font-semibold text-white hover:bg-green-deep transition-all"
          >
            Enviar foto do pet
          </Link>
          {code && (
            <Link
              to={`/pedido/${code}`}
              className="rounded-full bg-white border border-beige px-7 py-3.5 text-sm font-semibold text-ink"
            >
              Acompanhar pedido
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );
}
