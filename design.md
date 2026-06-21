# PetArte — Design System

## Brand
Premium pet illustration brand. Emotional, warm, trustworthy. Inspired by Apple, Etsy, Chewy.
Goal: maximize conversion. Visitor understands product, how it works, how to send a photo, and how to buy within 5 seconds.

## Colors
```
--cream:      #FBF8F3  (page background)
--cream-deep: #F3EDE3  (alt sections)
--beige:      #E8DDC9  (cards, soft borders)
--white:      #FFFFFF
--green:      #7BA886  (primary soft green - CTAs, accents)
--green-deep: #5E8C6A  (hover, emphasis)
--gold:       #C9A24B  (premium accent, stars, badges)
--gold-soft:  #E5D2A0
--ink:        #2E2A24  (primary text)
--ink-soft:   #6B6258  (secondary text)
```
Dominant: cream/white. Accents: green (action) + gold (premium). Never overuse accents.

## Typography
- Display/Headings: **Fraunces** (serif, warm, premium, emotional) — weights 400/500/600
- Body/UI: **Plus Jakarta Sans** (clean geometric sans) — 400/500/600/700
- Headlines large with tight line-height (1.05–1.15). Body generous (1.6).
- Load via Google Fonts.

## Layout
- Mobile-first, fully responsive.
- Max content width: 1200px, generous horizontal padding (1.25rem mobile, up to 5rem desktop).
- Lots of negative space. Sections breathe with py-20 to py-28.
- Asymmetric hero: text left, before/after image right (stacks on mobile).

## Shape & Style
- Rounded corners everywhere: cards rounded-3xl (24px), buttons rounded-full, inputs rounded-2xl.
- Soft shadows: shadow-[0_8px_30px_rgba(46,42,36,0.06)]. No harsh borders.
- Subtle 1px borders in beige for definition.

## Motion (Motion / framer-motion)
- One orchestrated page-load per section: staggered fade-up reveals on scroll (whileInView).
- Hover: gentle scale (1.02) + shadow lift on cards and buttons.
- Keep subtle. No bounce overload.

## Components
- **Buttons**: primary = green bg, white text, rounded-full, px-7 py-3.5. secondary = white bg, ink text, beige border.
- **Cards**: white bg, rounded-3xl, soft shadow, hover lift.
- **Badges/Trust icons**: gold/green icon in soft circle.
- **Sticky header**: translucent cream with blur, logo left, nav center, CTA right. Collapses to mobile menu.
- **Floating WhatsApp** button bottom-right (green circle).

## Sections (single landing page)
1. Sticky Header
2. Hero (headline + before/after + 2 CTAs)
3. Trust bar (icons strip)
4. Como Funciona (4 steps)
5. Galeria (filterable grid + lightbox modal)
6. Produtos (cards with price, parcelamento, Comprar)
7. Upload de Foto (drag-drop + pet form) ← key conversion element
8. Orçamento Rápido (calculator)
9. Depoimentos (carousel)
10. FAQ (accordion)
11. CTA final
12. Footer

## Pages
- `/` landing
- `/pedido/:id` order status tracker (Foto Recebida → Arte em Produção → Aguardando Aprovação → Produção → Enviado)
- `/sucesso` post-checkout confirmation

## UX Rules
- Every CTA leads to upload or checkout.
- Loading states on all async actions.
- Mobile menu, large tap targets.
- Portuguese (Brazil) copy throughout.
