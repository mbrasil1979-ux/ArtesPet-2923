import { motion } from "motion/react";
import { SectionHeading } from "./section-heading";

const STEPS = [
  { emoji: "📸", title: "Envie a foto", desc: "Mande uma foto nítida do seu pet pelo nosso formulário." },
  { emoji: "🎨", title: "Criamos a arte", desc: "Nossa equipe de artistas cria uma ilustração exclusiva." },
  { emoji: "✅", title: "Você aprova", desc: "Revise a arte e peça ajustes até ficar perfeita." },
  { emoji: "📦", title: "Produzimos e enviamos", desc: "Produzimos seu produto e enviamos para todo o Brasil." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Simples e rápido"
          title="Como Funciona"
          subtitle="Em apenas 4 passos seu pet vira uma obra de arte."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-3xl bg-white border border-beige p-7 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all overflow-hidden"
            >
              <div className={`absolute -top-12 -right-12 h-40 w-40 rounded-full blur-2xl opacity-20 ${
                i % 4 === 0 ? 'bg-coral' : i % 4 === 1 ? 'bg-turquoise' : i % 4 === 2 ? 'bg-yellow' : 'bg-purple'
              }`} />
              <span className="absolute top-6 right-6 text-5xl font-display text-yellow select-none opacity-30">
                {i + 1}
              </span>
              <div className="text-4xl">{s.emoji}</div>
              <h3 className="mt-5 text-xl">{s.title}</h3>
              <p className="mt-2 text-ink-soft leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#enviar-foto"
            className="inline-block rounded-full bg-turquoise px-8 py-4 text-base font-semibold text-white shadow-soft hover:bg-turquoise-deep hover:scale-[1.03] transition-all"
          >
            Começar agora
          </a>
        </div>
      </div>
    </section>
  );
}
