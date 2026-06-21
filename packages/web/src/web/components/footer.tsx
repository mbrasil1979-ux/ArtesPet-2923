import { Instagram, Facebook } from "lucide-react";
import { SITE } from "../lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <img src={`/logo.png?v=${Date.now()}`} alt="ArtePets" className="h-11 w-auto object-contain brightness-0 invert" />
            <p className="mt-4 text-sm leading-relaxed text-cream/60 max-w-xs">
              Transformamos seu pet em uma obra de arte exclusiva. Feito com carinho para amantes de
              animais.
            </p>
          </div>

          <div>
            <h4 className="text-cream font-semibold mb-4 font-sans text-sm">Navegação</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#top" className="hover:text-cream transition-colors">Início</a></li>
              <li><a href="#produtos" className="hover:text-cream transition-colors">Produtos</a></li>
              <li><a href="#galeria" className="hover:text-cream transition-colors">Galeria</a></li>
              <li><a href="#enviar-foto" className="hover:text-cream transition-colors">Enviar Foto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-semibold mb-4 font-sans text-sm">Suporte</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#faq" className="hover:text-cream transition-colors">FAQ</a></li>
              <li><a href="#rastreio" className="hover:text-cream transition-colors">Rastrear Pedido</a></li>
              <li><a href={`mailto:${SITE.email}`} className="hover:text-cream transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Termos de Uso</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-semibold mb-4 font-sans text-sm">Redes Sociais</h4>
            <div className="flex gap-3">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="grid place-items-center h-10 w-10 rounded-full bg-cream/10 hover:bg-green transition-colors">
                <Instagram size={18} />
              </a>
              <a href={SITE.facebook} target="_blank" rel="noreferrer" className="grid place-items-center h-10 w-10 rounded-full bg-cream/10 hover:bg-green transition-colors">
                <Facebook size={18} />
              </a>
            </div>
            <p className="mt-5 text-sm text-cream/60">{SITE.email}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} {SITE.brand}. Todos os direitos reservados.</p>
          <p>Feito com 🐾 para amantes de pets</p>
        </div>
      </div>
    </footer>
  );
}
