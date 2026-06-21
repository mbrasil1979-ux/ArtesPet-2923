# PetArte — Progresso

## Feito
- [x] Logo, imagens galeria/produtos/depoimentos geradas
- [x] app_init, design.md
- [x] Schema DB (orders, gallery, testimonials, leads) + push + seed
- [x] API: products, quote, gallery, testimonials, upload presign, submit-photo, order status, checkout (MP), leads
- [x] styles.css (paleta + fonts), index.html
- [x] lib/site.ts, lib/products.ts
- [x] Header, Hero

## A fazer (componentes)
- [ ] TrustBar
- [ ] ComoFunciona (4 passos)
- [ ] Galeria (filtros + lightbox)
- [ ] Produtos (cards + comprar -> checkout modal)
- [ ] UploadFoto (drag-drop + form pet) - KEY
- [ ] OrcamentoRapido (calculadora)
- [ ] Depoimentos (carrossel)
- [ ] FAQ (accordion)
- [ ] CTA final + Rastreio inline
- [ ] Footer
- [ ] FloatingWhatsApp
- [ ] CheckoutModal (MP)

## Pages
- [ ] index.tsx (montar tudo)
- [ ] pedido/:code (status tracker)
- [ ] sucesso

## Final
- [x] bun run build OK
- [x] rodar dev na 4200 OK
- [x] testado: hero, produtos, upload, galeria, depoimentos, order tracker, mobile
- [x] logo cortada (837x263)
- [ ] aguardando: WhatsApp number + MP token
- [ ] deliver

## Notas
- MP precisa MERCADOPAGO_ACCESS_TOKEN (fallback WhatsApp se ausente) -> pedir secret
- WhatsApp number placeholder em site.ts (editar depois)
