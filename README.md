# ChocoGaarden — Tradition with a Touch of Love

An immersive, editorial-style landing page for **ChocoGaarden**, the Coimbatore-based house behind **Palasar** (fruit syrups & jellies) and **Ammachi's Recipe** (pickles, thokku, podi & traditional South Indian mixes).

The page presents the real brand, real product photography and the full 47-product catalogue, with a bespoke 3D hero built from the official Palasar Rose Syrup bottle and procedurally modelled fruits and spices.

## Tech stack

- **React 19 + Vite 8** (JavaScript, no TypeScript)
- **Tailwind CSS v4** (via `@tailwindcss/vite`) + a custom design system in `src/index.css`
- **Three.js · React Three Fiber · Drei** for the 3D hero
- **GSAP ScrollTrigger** for scroll-scrubbed reveals and parallax
- **Framer Motion** for UI transitions (hero entrance, tabs, filters, mobile menu)
- **lucide-react** for icons, with custom social icons
- **self-hosted fonts** via Fontsource: Fraunces Variable (display) and Manrope Variable (sans)

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Page structure

| Section | Component | Highlights |
| --- | --- | --- |
| Header | `src/components/layout/Header.jsx` | Transparent over the hero, turns cream on scroll; scroll progress bar; full-screen mobile menu |
| 1. Hero | `src/components/hero/Hero.jsx` | R3F still life with the real Rose Syrup bottle, golden halo, podium, citrus, mango, pomegranate, spices, petals & sparkles; pointer + scroll parallax |
| 2. Palasar | `src/components/sections/Palasar.jsx` | Interactive Syrups / Jellies showcase with real names, prices, sizes and stock; note cards with parallax photography |
| Flavour marquee | `src/components/ui/FlavorMarquee.jsx` | Scrolling flavour band between sections |
| 3. Ammachi's Recipe | `src/components/sections/Ammachis.jsx` | Cinematic kitchen banner, arch-framed story image, four category rows that filter the collection, Pineapple Payasam Mix feature |
| 4. Our Heritage | `src/components/sections/Heritage.jsx` | GSAP word-by-word statement, parallax collage, pull quote and three values |
| 5. Collection | `src/components/sections/Collection.jsx` | All 47 products with category filters (All / Syrups / Jellies / Thokku / Pickles / Podi / Ready Mixes), sold-out states and direct links to the official store |
| 6. Footer | `src/components/layout/Footer.jsx` | Brand, tagline, explore links, range shortcuts, socials, address & directions |

## Project structure

```
src/
  components/
    hero/            Hero, HeroCanvas (WebGL detection, error boundary, fallback), HeroScene, scene/Objects.jsx, scene/textures.js
    layout/          Header, Footer
    sections/        Palasar, Ammachis, Heritage, Collection
    ui/              BrandIcons, FlavorMarquee, RotatingSeal, Wordmark
  data/
    products.js      Full catalogue scraped from chocogaarden.com/products.json (names, prices, sizes, availability, images, URLs)
    palasar.js       Showcase metadata (short names, swatches) paired with the real catalogue entries
    site.js          Brand info, navigation links, address and socials
  hooks/             useSectionAnimations (GSAP reveals + parallax)
  lib/gsap.js        GSAP + ScrollTrigger registration
  index.css          Tailwind import, design tokens, base styles and all section styles
public/
  images/            Optimised brand & section imagery + products/ (46 product photos)
  favicon.png
```

## Content & data notes

- Product names, prices (INR), sizes, availability and photos come from the official ChocoGaarden store. Product cards link directly to `https://chocogaarden.com/products/{handle}` — there is no backend or checkout on this page.
- Six items are shown as **Sold out** based on the official catalogue: Tender Jack Pickle, Strawberry Jelly, Mixed Veg Pickle, Kongu Nadu kollu Rasam Mix, Inji Puli Pickle and Grapes Jelly.
- **Kongu Nadu Milet Dosa Mix** has no product photo on the official store, so it uses a designed placeholder tile in the same visual language.
- The store's `chicken-pickle` product is mistagged under Palasar in the source catalogue; it is classified under **Ammachi's Recipe · Pickles** here.
- To update products or prices, edit `src/data/products.js` (or regenerate it from the store's `products.json`). No invented products, packaging or history are used.

## 3D hero behaviour

- The hero uses the transparent Rose Syrup bottle cutout plus procedurally generated Three.js objects — no external models or HDRIs are fetched.
- If WebGL is unavailable or the scene throws, it falls back to a styled static bottle image.
- Rendering pauses via `IntersectionObserver` when the hero is scrolled out of view, and pointer/float animations respect `prefers-reduced-motion`.
- Layout adapts: still life sits to the right of the headline on desktop and above it on tablet/mobile.

## Accessibility & performance

- Semantic landmarks, labelled sections, visible focus styles and skip-friendly anchor navigation.
- Native smooth scrolling with `scroll-padding-top` so anchor targets clear the fixed header.
- Lazy-loaded section and product imagery, preloaded hero bottle, self-hosted fonts, and `prefers-reduced-motion` handling in both CSS and JS.
- Verified at desktop (1440×900), tablet (768×1024) and mobile (390×844): no horizontal overflow, no broken images and no console errors.
