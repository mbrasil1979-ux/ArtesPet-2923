import { motion } from "motion/react";

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-28 bg-cream-deep">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 sm:p-16 text-center"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-yellow/15 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl text-cream leading-tight text-balance">
              Pronto para eternizar seu pet?
            </h2>
            <p className="mt-4 text-lg text-cream/70 max-w-xl mx-auto">
              Envie uma foto agora e receba uma arte exclusiva, sem compromisso.
            </p>
            <a
              href="#enviar-foto"
              className="mt-8 inline-block rounded-full bg-turquoise px-10 py-4 text-base font-semibold text-white shadow-soft hover:bg-turquoise-deep hover:scale-[1.03] transition-all"
            >
              Quero Minha Arte
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
