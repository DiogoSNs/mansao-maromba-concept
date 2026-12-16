# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary audience (the one being judged):** people evaluating the author's work — recruiters, studios, and potential clients looking at a portfolio piece. They arrive cold, skim for a few seconds, and decide whether the craft (motion, scrollytelling, art direction, performance) is worth a closer look.

**In-fiction audience (the one the page speaks to):** young Brazilian adults (18+) immersed in gym culture, *resenha*, and nightlife. They are not shopping; they are taking in the vibe of the brand and its flavors.

All on-page copy addresses the in-fiction audience. The quality bar is set by the primary audience.

## Product Purpose

An **unofficial concept redesign** of the Mansão Maromba brand site, built as a **portfolio piece**. It presents the brand's line of ready-to-drink 1L combos (six editions) as an immersive, cinematic one-page experience.

Primary action on the page: explore the flavors and feel the brand's atmosphere.

Success = an evaluator finishes the scroll convinced the author can deliver award-level motion, scroll-driven storytelling, and art direction that holds 60fps on mobile.

## Positioning

A concept, not a store: no cart, prices, or checkout. It exists to show what the brand *could* feel like online. It is radical, nocturnal, and cinematic, where the incumbent category defaults to corporate portals or generic templates.

**Art direction (Phase 2):** a cosmic night ("Explosão Extraterrestre", from the brand's own label copy). A live star field, an eclipsed dark planet behind the giant "MANSÃO MAROMBA", a quiet saucer with a light beam, and an atmosphere that takes on the color of the chosen edition. References: `briefing/ref-hero-v2.jpeg` (hero) and `briefing/ref-scroll-v2.jpeg` (Act 02).

## Operating Context

- Viewed mainly as a portfolio link: often on a phone first, then on desktop.
- Single page with smooth scroll (Lenis) and scroll-linked motion (Framer Motion `useScroll`/`useTransform`/`useSpring`). Sections flow into each other without hard cuts.
- Section order is fixed by the brief (`briefing/contexto.md`): fixed minimal navbar → hero stage with 6-edition selector → double kinetic-type marquee → sticky section in 3 narrative acts → bento grid of atmosphere/spec cards → editorial footer with oversized cropped type and the legal notices.
- **Hero:** the overview orbit ("O de sempre") and the centered focus mode stay. Choosing an edition (orbit bottle or card) sends that bottle along a shared `layoutId` to center stage; switching slides between flavors; Esc, ← and → work in focus.
- **Three acts, three scenes:** one continuous bottle carries the scroll story. Act 01 *A cultura* (22:47): the bottle joins the other five in a fan formation over "TREINO PESADO / RESENHA REAL". Act 02 *A atmosfera* (01:30): the others recede, and the bottle grows and tilts +14° across "SOM ALTO / LUZ BAIXA" with an accent contour and a rhythm visualizer. Act 03 *O ritual* (04:12): a -8° macro under a stage light over "GARRAFA SUANDO / ATÉ AMANHECER", with the serving specs, before it hands off to the bento sheet. A chapter rail and one rolling night clock tie them together.

## Capabilities and Constraints

- **Scope:** one page only. No additional routes are planned.
- **Stack:** React + Vite + TypeScript + Tailwind CSS (v4). Animation only with Framer Motion and Lenis; icons only from `lucide-react`. **GSAP and Three.js must not be installed**: the sky is Canvas 2D, the planet and saucer are SVG, the rest is CSS.
- **Packaging:** each Combo de 1L is a **bottle (garrafa)**, never a can ("lata").
- **Product assets:** the real transparent bottle photos live in `public/produtos/<slug>.png`. `BottleVisual` falls back to the stylized SVG render whenever a photo is missing. Every photo is normalized with `scripts/normalize-bottles.py`: trim at alpha > 15, bottle 1760px tall, centered on a 600×1800 transparent canvas. Originals are kept in `assets/produtos-originais/`.
- **Logo:** the official vector logo is stacked (MANSÃO / alien + machetes / MAROMBA). `scripts/build-logo.py` builds the web versions from `assets/logo-original.svg`: `public/logo.svg` (full) and `public/logo-simbolo.svg` (symbol only). Both use `currentColor` (`#F5F5F7`) and have no background. The navbar pairs the symbol with the "MANSÃO MAROMBA" type; the footer uses the full logo, small and muted.
- **Performance:** 60fps target, mobile-first. Animate only `transform` and `opacity`, never heavy `filter`/`blur`. Every scroll-driven layer is promoted; React state changes only on discrete events (act change, edition change), never per frame; the canvas caps DPR at 1.5 and pauses in hidden tabs; marquee strips pause off-screen. Measured on the production build in headless Chrome at 390×844 with 4× CPU throttling: median frame 16.7ms across a full-page scroll (software compositing, so real GPUs do better).
- **Layout:** the root container uses `overflow-x: clip`, never `overflow-x: hidden`, which would break `position: sticky`.
- **Interactivity:** the active flavor is global state. The hero selector, the orbit bottles and the bento selector drive it; the navbar, the acts, the bento sheet and the sky reflect it. With nothing chosen, the acts use edition 001 as protagonist in neutral Bone light.
- **Language:** all copy in Brazilian Portuguese (`lang="pt-BR"`).

### Terminology

- The product is a **"Combo de 1L"**, always talked about as **editions (edições)** and **flavors (sabores)**.
- Volume is **1L for every edition**.
- **Never** call the products "energético".

### The six editions (real copy, verbatim)

| # | Edition | Accent | Tagline | Spec |
|---|---|---|---|---|
| 01 | Whisky + Combo | `#F5B82E` | O clássico absoluto da madrugada. | 1L // EDIÇÃO ORIGINAL |
| 02 | Whisky Double Darkness | `#A855F7` | Mais encorpado, intenso e feito pra noite. | 1L // EXTRA INTENSO |
| 03 | Whisky Colors Berry | `#FF2A5F` | Frutas vermelhas intensas em edição limitada. | 1L // EDIÇÃO LIMITADA |
| 04 | Whisky Maçã Verde | `#39FF14` | Ácido, gelado no limite e direto ao ponto. | 1L // CÍTRICO GELADO |
| 05 | Whisky Tigrinho | `#FF6B00` | Manga com maracujá no ritmo do rolê. | 1L // MANGA & MARACUJÁ |
| 06 | Gray Mago Loko | `#38BDF8` | Edição especial com estética fora do padrão. | 1L // SPECIAL DROP |

Remaining fixed copy (hero subtitle, both marquee lines, the three acts) lives in `briefing/contexto.md` and is used verbatim.

## Brand Commitments

- **Name:** Mansão Maromba, used in a concept with **no affiliation with the brand**. The site must say so.
- **Mandatory footer notices:** "+18 — Beba com moderação" and "Conceito não oficial".
- **Feel (client-given, binding):** radical, nocturnal, cinematic.
- **Must never look like:** a corporate portal, a generic AI template, an e-commerce site with a cart, or something cute.
- **Pinned palette and typography:** the brief fixes the base colors (`#050505` background, `#0F0F11` surfaces, `#F5F5F7`/`#A1A1AA` text), one accent per edition (see the editions table above), and the fonts Anton (display), Inter (body), and JetBrains Mono (tags/data). See `briefing/contexto.md`. These are binding.
- **Visual references:** `briefing/ref-1.jpg` … `ref-5.jpg`, the scrollytelling reference described in `briefing/referencias.md`, and the Phase 2 references `briefing/ref-hero-v2.jpeg` (cosmic hero, cards with whole bottles) and `briefing/ref-scroll-v2.jpeg` (Act 02 diagonal protagonist).
- **Removed in Phase 2, do not bring back:** the wristband band drawn around the bottle neck, the tab-cut ("bandeirinha") swatches and the "Uma pulseira, seis cores" bento card. They read as stickers on top of a real product.

## Evidence on Hand

- Brief and real copy: `briefing/contexto.md`, `briefing/referencias.md`.
- Visual references: `briefing/ref-1.jpg` to `briefing/ref-5.jpg`, `briefing/ref-hero-v2.jpeg`, `briefing/ref-scroll-v2.jpeg`.
- **Real product photography:** six transparent PNGs of the 1L PET bottles (wide cap, rounded shoulder, no thin neck), normalized as described above. 04 Maçã Verde and 06 Gray Mago Loko came in at lower resolution and were upscaled about 2.3×, so they are slightly softer; replace them when sharper files exist. 01 and 02 have black bodies and get a static rim light (`darkBody` in `src/data/flavors.ts`) so they do not disappear into `#050505`.
- **Official logo:** vector file, see Capabilities above. The original is kept in `assets/logo-original.svg`.
- **No** video loops yet.
- **Do not fabricate:** prices, nutritional or alcohol content, sales figures, testimonials, store locations, press quotes, or social-proof numbers.

## Product Principles

1. **Atmosphere over information.** The visitor comes to feel the brand, not to compare specs; every section serves mood and rhythm.
2. **The active flavor owns the stage.** Color, type, and motion respond to the selected edition; switching flavors is the signature interaction.
3. **Continuous scroll, no hard cuts.** Sections hand off to each other as one cinematic sequence.
4. **Craft is the proof.** As a portfolio piece, smoothness (60fps, reduced-motion fallback) and finish count as much as the concept.
5. **Honest concept.** Clearly unofficial, legally responsible (+18), and never inflated with invented claims.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion`: provide a calm, fully readable experience without scroll-driven or looping motion. Built: Lenis off, no parallax or loops, a static sky, layout and transform animation off (opacity only), and the three acts as three static stages in their composed poses.
- Keyboard: every edition is a real toggle button; Esc returns to the overview; ← → change edition in focus; the act rail and the bento timeline are buttons that scroll to each act.
- Mobile-first; the narrative must work on small touch screens.
- The 18+ responsible-drinking notice is always present in the footer.
