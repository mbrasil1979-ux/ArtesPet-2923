import { motion } from "motion/react";
import { Star, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-24">
      {/* background suave */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-turquoise/15 blur-3xl" />
        <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-yellow/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-coral/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-beige px-4 py-1.5 text-xs font-semibold text-ink-soft shadow-soft">
            <Sparkles size={14} className="text-yellow" />
            Arte exclusiva feita à mão por artistas
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-balance">
            Transforme seu Pet em uma <span className="text-turquoise-deep">Obra de Arte</span> Inesquecível
          </h1>

          <p className="mt-5 text-lg text-ink-soft leading-relaxed max-w-xl">
            Envie uma foto do seu melhor amigo e receba uma ilustração exclusiva
            transformada em quadros, canecas, almofadas e muito mais.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#enviar-foto"
              className="rounded-full bg-turquoise px-8 py-4 text-center text-base font-semibold text-white shadow-soft hover:bg-turquoise-deep hover:scale-[1.03] transition-all"
            >
              Quero Minha Arte
            </a>
            <a
              href="#galeria"
              className="rounded-full bg-white px-8 py-4 text-center text-base font-semibold text-ink border border-beige shadow-soft hover:scale-[1.03] transition-all"
            >
              Ver Exemplos
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["/testimonials/customer-1.png", "/testimonials/customer-2.png", "/gallery/dog-1.png"].map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-10 w-10 rounded-full object-cover border-2 border-cream"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-gold text-yellow" />
                ))}
              </div>
              <p className="text-xs text-ink-soft mt-0.5">+2.000 pets eternizados</p>
            </div>
          </div>
        </motion.div>

        {/* before/after */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-soft-lg bg-white p-2">
            <img
              src="/hero-beforeafter.png"
              alt="Antes e depois — foto do pet transformada em ilustração"
              className="w-full h-auto rounded-[1.6rem] object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <span className="rounded-full bg-white shadow-soft px-4 py-1.5 text-xs font-semibold text-ink-soft">
              📸 Foto Real
            </span>
            <span className="rounded-full bg-turquoise shadow-soft px-4 py-1.5 text-xs font-semibold text-white">
              🎨 Ilustração
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
