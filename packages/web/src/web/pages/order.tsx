import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import { CheckCircle2, Circle, Loader2, ArrowLeft, PackageCheck } from "lucide-react";
import { api } from "../lib/api";
import { STATUS_LABELS, STATUS_DESC, SITE, whatsappLink } from "../lib/site";
import { FloatingWhatsApp } from "../components/floating-whatsapp";

export default function OrderPage() {
  const { code } = useParams<{ code: string }>();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["order", code],
    queryFn: async () => {
      const res = await api.orders[":code"].$get({ param: { code } });
      if (!res.ok) throw new Error("not found");
      return res.json();
    },
    retry: false,
  });

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-beige bg-cream/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="mx-auto max-w-[800px] px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
            <ArrowLeft size={18} /> Voltar ao site
          </Link>
          <img src="/logo.png" alt="ArtePets" className="h-8 w-auto object-contain" />
        </div>
      </header>

      <main className="mx-auto max-w-[800px] px-5 sm:px-8 py-12">
        {isLoading ? (
          <div className="grid place-items-center py-24 text-ink-soft">
            <Loader2 size={32} className="animate-spin" />
            <p className="mt-3">Buscando seu pedido...</p>
          </div>
        ) : isError || !(data as any)?.order ? (
          <div className="text-center py-20">
            <h1 className="text-2xl">Pedido não encontrado</h1>
            <p className="mt-3 text-ink-soft">
              Verifique se o código <strong>{code}</strong> está correto.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block rounded-full bg-green px-7 py-3 text-sm font-semibold text-white"
            >
              Voltar ao início
            </Link>
          </div>
        ) : (
          <OrderContent data={data as any} code={code} />
        )}
      </main>
      <FloatingWhatsApp />
    </div>
  );
}

function OrderContent({ data, code }: { data: any; code: string }) {
  const { order, flow, stepIndex } = data;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-white border border-beige shadow-soft p-7 sm:p-9"
      >
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <span className="text-sm text-ink-soft">Pedido</span>
            <h1 className="text-3xl font-display text-green-deep tracking-wide">{order.code}</h1>
          </div>
          {order.status === "enviado" && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green/10 px-4 py-2 text-sm font-semibold text-green-deep">
              <PackageCheck size={16} /> Enviado
            </span>
          )}
        </div>

        {order.petName && (
          <p className="mt-2 text-ink-soft">
            Pet: <strong className="text-ink">{order.petName}</strong>
            {order.productName && <> • {order.productName}</>}
          </p>
        )}

        {/* timeline */}
        <div className="mt-9 space-y-1">
          {flow.map((step: string, i: number) => {
            const done = i < stepIndex;
            const current = i === stepIndex;
            return (
              <div key={step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    className={`grid place-items-center h-9 w-9 rounded-full shrink-0 ${
                      done || current ? "bg-green text-white" : "bg-beige/60 text-ink-soft"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 size={20} />
                    ) : current ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Circle size={16} />
                    )}
                  </motion.div>
                  {i < flow.length - 1 && (
                    <div className={`w-0.5 flex-1 min-h-[40px] ${done ? "bg-green" : "bg-beige"}`} />
                  )}
                </div>
                <div className={`pb-6 ${current ? "" : "opacity-70"}`}>
                  <p className={`font-semibold ${current ? "text-green-deep" : "text-ink"}`}>
                    {STATUS_LABELS[step]}
                  </p>
                  <p className="text-sm text-ink-soft mt-0.5">{STATUS_DESC[step]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div className="mt-6 rounded-3xl bg-cream-deep p-6 text-center">
        <p className="text-ink-soft">Tem alguma dúvida sobre seu pedido?</p>
        <a
          href={whatsappLink(`Olá! Quero saber sobre meu pedido ${code}`)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block rounded-full bg-green px-7 py-3 text-sm font-semibold text-white hover:bg-green-deep transition-all"
        >
          Falar no WhatsApp
        </a>
      </div>
    </>
  );
}
