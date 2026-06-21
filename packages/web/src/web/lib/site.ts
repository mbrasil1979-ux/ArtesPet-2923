// Configurações editáveis do site
export const SITE = {
  brand: "ArtePets",
  whatsapp: "5512988525668", // formato: 55 + DDD + número
  whatsappMessage: "Olá! Quero transformar meu pet em uma obra de arte 🎨",
  email: "estudioartepet@gmail.com",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  tiktok: "https://tiktok.com",
  pinterest: "https://pinterest.com",
};

export function whatsappLink(text?: string) {
  const msg = encodeURIComponent(text || SITE.whatsappMessage);
  return `https://wa.me/${SITE.whatsapp}?text=${msg}`;
}

export const STATUS_LABELS: Record<string, string> = {
  foto_recebida: "Foto Recebida",
  arte_producao: "Arte em Produção",
  aguardando_aprovacao: "Aguardando Aprovação",
  producao: "Produção",
  enviado: "Enviado",
};

export const STATUS_DESC: Record<string, string> = {
  foto_recebida: "Recebemos a foto do seu pet e já está na fila da nossa equipe.",
  arte_producao: "Nossos artistas estão criando a ilustração exclusiva.",
  aguardando_aprovacao: "Sua arte está pronta! Aguardando sua aprovação.",
  producao: "Arte aprovada! Estamos produzindo seu produto.",
  enviado: "Seu pedido foi enviado e está a caminho. 📦",
};

export function brl(n: number) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function parcelas(n: number, vezes = 6) {
  return brl(n / vezes);
}
