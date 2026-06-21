import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { whatsappLink } from "../lib/site";

const NAV = [
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Galeria", href: "#galeria" },
  { label: "Produtos", href: "#produtos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/85 backdrop-blur-xl shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-20 sm:h-24 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img src={`/logo.png?v=3`} alt="ArtePets" className="h-14 sm:h-18 w-auto object-contain" />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-ink-soft hover:text-ink transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#rastreio"
            className="text-sm font-medium text-ink-soft hover:text-ink transition-colors"
          >
            Rastrear pedido
          </a>
          <a
            href="#enviar-foto"
            className="rounded-full bg-green px-6 py-2.5 text-sm font-semibold text-white hover:bg-green-deep transition-all hover:scale-[1.03]"
          >
            Quero Minha Arte
          </a>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-cream/95 backdrop-blur-xl border-t border-beige px-5 py-4 flex flex-col gap-1">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-ink border-b border-beige/60"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#rastreio"
            onClick={() => setOpen(false)}
            className="py-3 text-base font-medium text-ink border-b border-beige/60"
          >
            Rastrear pedido
          </a>
          <a
            href="#enviar-foto"
            onClick={() => setOpen(false)}
            className="mt-3 rounded-full bg-green px-6 py-3 text-center text-base font-semibold text-white"
          >
            Quero Minha Arte
          </a>
        </div>
      )}
    </header>
  );
}
