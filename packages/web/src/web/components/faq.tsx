import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "./section-heading";

const FAQS = [
  {
    q: "Quanto tempo leva a criação?",
    a: "A ilustração fica pronta em 2 a 4 dias úteis. Após sua aprovação, o produto é produzido e enviado em até 7 dias úteis.",
  },
  {
    q: "Posso solicitar alterações?",
    a: "Sim! Você revisa a arte antes da produção e pode pedir ajustes até ficar exatamente do seu jeito.",
  },
  {
    q: "Como envio a foto?",
    a: "Basta usar nosso formulário de upload aqui no site. Aceitamos JPG, PNG e WEBP. Quanto mais nítida a foto, melhor o resultado.",
  },
  {
    q: "Quais produtos posso personalizar?",
    a: "Quadros, canecas, almofadas, pôsteres e camisetas — todos com a ilustração exclusiva do seu pet.",
  },
  {
    q: "Qual o prazo de entrega?",
    a: "Enviamos para todo o Brasil. O prazo varia conforme a região, normalmente de 3 a 10 dias úteis após a produção.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas Frequentes" />

        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-beige shadow-soft overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-ink">{f.q}</span>
                <span
                  className={`grid place-items-center h-7 w-7 rounded-full bg-turquoise/10 text-turquoise-deep shrink-0 transition-transform ${
                    open === i ? "rotate-45" : ""
                  }`}
                >
                  <Plus size={16} />
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-6 pb-5 text-ink-soft leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
