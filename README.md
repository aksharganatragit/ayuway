# Ayuway — Dummy Storefront

**Ancient wisdom. Everyday rituals.**

A visually-polished, mobile-responsive Ayurvedic e-commerce dummy built on Angular 20 + Tailwind CSS. Designed to be swap-in ready for real product photography and backend APIs.

---

## Quick start

```bash
cd C:\Angular\ayuway
npm install        # only if node_modules is missing
npm start          # → http://localhost:4200
```

Open VS Code:

```bash
code .
```

Then hit **F5** or run `npm start` from the integrated terminal.

---

## What's inside

- **Angular 20** with standalone components, new `@if/@for` control flow, and signals
- **Tailwind CSS 3** with a custom pastel palette (sage green + turmeric + terracotta + cream)
- **Lucide icons** for a consistent line-icon set
- **Angular Animations** + **IntersectionObserver** for scroll-reveal
- **Signal-based reactive state** (no RxJS overhead for cart/auth)
- Zero extra deps — no GSAP, no NgRx, no Material

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, category tiles, bestsellers, journal |
| `/shop` | Shop — left sidebar filters, product grid |
| `/product/:code` | Product detail |
| `/about` | Brand story |
| `/contact` | Contact form |
| `/login` | Customer + Distributor login (role toggle) |
| `/checkout` | Checkout (auth-guarded) |
| `/distributor` | Partner landing (public) + dashboard (distributor-only) |

## Products

**15 placeholder products** across 3 categories, each with a generated SVG bottle in a matching colour:

- **Wellness Capsules** (5) — Kenkarsudha, Hridayamrit, Madhuhari, Ashwasudha, Sandhisudha
- **Personal Care** (5) — Keshmool, Twakshree, Dantsudha, Mukhaprabha, Anga Snehana
- **Panchagavya Essentials** (5) — A2 Gir Ghee, Panchagavya Tablet, Gomutra Ark, Havan Samagri, Dhoop

## How to add real product images

1. Drop your product photos into `src/assets/products/` (e.g., `kenkarsudha.jpg`).
2. Open `src/app/core/data/products.data.ts` and set `imageUrl: '/assets/products/kenkarsudha.jpg'` on the matching product.
3. In `src/app/shared/components/product-card/product-card.ts` and the PDP, swap the `<app-bottle-svg>` for an `<img>` when `imageUrl` is present.

## How to add more categories (scales to 30+)

1. Open `src/app/core/data/categories.data.ts`, add a new entry with `slug`, `label`, `tagline`, `description`, `icon`, `accentColor`.
2. Add corresponding products in `products.data.ts` with the new `category` slug.
3. The sidebar and shop page will pick them up automatically.

## Cart & Auth

- Cart state lives in `CartService` (signal-based), persisted to `localStorage` under `ayuway.cart.v1`.
- Auth is mocked — **any email + password works**. Role toggle on `/login` decides customer vs distributor.
- Distributor login grants access to `/distributor` dashboard with KPIs, sales trend chart, and activity feed.

## Placeholders to swap before launch

| Placeholder | Where |
|---|---|
| FDSA, FSSAI, AYUSH, ISO badges | `src/app/shared/components/footer/footer.ts` |
| Company address, FSSAI Lic No, GSTIN, CIN | footer component |
| Phone, email, WhatsApp numbers | footer + contact page |
| Journal article images (Unsplash URLs) | `src/app/pages/home/home.ts` |
| Testimonial quote | home page |

## Commands

```bash
npm start          # dev server (http://localhost:4200)
npm run build      # production build → dist/ayuway
npm test           # unit tests (Karma + Jasmine)
```

---

Built with care. Swap placeholders. Launch.
