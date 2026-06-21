import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { api } from "../lib/api";
import { SectionHeading } from "./section-heading";

type T = {
  id: number;
  customerName: string;
  customerPhoto: string;
  petPhoto: string;
  rating: number;
  review: string;
};

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const { data } = useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => (await api.testimonials.$get()).json(),
  });
  const items: T[] = (data?.items ?? []) as T[];
  if (!items.length) return null;

  const cur = items[idx % items.length];
  const next = () => setIdx((i) => (i + 1) % items.length);
  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length);

  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-cream-deep relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-turquoise/10 blur-3xl" />
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Quem já transformou"
          title="O que dizem nossos clientes"
        />

        <div className="mt-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={cur.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="rounded-[2rem] bg-white border border-beige shadow-soft p-8 sm:p-12 text-center"
            >
              <Quote size={40} className="mx-auto text-coral" />
              <div className="mt-4 flex justify-center gap-1">
                {[...Array(cur.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-yellow" />
                ))}
              </div>
              <p className="mt-5 text-lg sm:text-xl text-ink leading-relaxed max-w-2xl mx-auto font-display">
                "{cur.review}"
              </p>
              <div className="mt-7 flex items-center justify-center gap-3">
                <div className="relative">
                  <img
                    src={cur.customerPhoto}
                    alt={cur.customerName}
                    className="h-14 w-14 rounded-full object-cover border-2 border-cream"
                  />
                  <img
                    src={cur.petPhoto}
                    alt="pet"
                    className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full object-cover border-2 border-white"
                  />
                </div>
                <div className="text-left">
                  <p className="font-semibold">{cur.customerName}</p>
                  <p className="text-xs text-ink-soft">Cliente verificado</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="grid place-items-center h-11 w-11 rounded-full bg-white border border-beige shadow-soft hover:bg-cream transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === idx % items.length ? "w-7 bg-turquoise" : "w-2 bg-beige"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="grid place-items-center h-11 w-11 rounded-full bg-white border border-beige shadow-soft hover:bg-cream transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
