import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { X } from "lucide-react";
import { api } from "../lib/api";
import { SectionHeading } from "./section-heading";

const FILTERS = [
  { key: "todos", label: "Todos" },
  { key: "cachorros", label: "Cachorros" },
  { key: "gatos", label: "Gatos" },
  { key: "quadros", label: "Quadros" },
  { key: "canecas", label: "Canecas" },
  { key: "almofadas", label: "Almofadas" },
  { key: "outros", label: "Outros" },
];

type Item = { id: number; title: string; imageUrl: string; category: string };

export function Gallery() {
  const [filter, setFilter] = useState("todos");
  const [lightbox, setLightbox] = useState<Item | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => (await api.gallery.$get()).json(),
  });

  const items: Item[] = (data?.items ?? []) as Item[];
  const filtered = filter === "todos" ? items : items.filter((i) => i.category === filter);

  return (
    <section id="galeria" className="py-20 sm:py-28 bg-cream-deep relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-0 h-80 w-80 rounded-full bg-purple/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-yellow/10 blur-3xl" />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Inspiração"
          title="Galeria de Artes"
          subtitle="Veja transformações reais e imagine o seu pet eternizado."
        />

        {/* filtros */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                filter === f.key
                  ? "bg-turquoise text-white shadow-soft"
                  : "bg-white text-ink-soft border border-beige hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* grid */}
        {isLoading ? (
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-beige/50 animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div layout className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((it) => (
                <motion.button
                  layout
                  key={it.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightbox(it)}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-soft"
                >
                  <img
                    src={it.imageUrl}
                    alt={it.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/60 to-transparent p-3 text-left text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {it.title}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-ink/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-12 right-0 grid place-items-center h-10 w-10 rounded-full bg-white text-ink"
              >
                <X size={20} />
              </button>
              <img src={lightbox.imageUrl} alt={lightbox.title} className="w-full rounded-3xl shadow-soft-lg" />
              <p className="mt-4 text-center font-display text-xl text-white">{lightbox.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
