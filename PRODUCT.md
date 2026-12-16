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

## Operating Context

- Viewed mainly as a portfolio link: often on a phone first, then on desktop.
- Single page with smooth scroll (Lenis) and scroll-linked motion (Framer Motion `useScroll`/`useTransform`). Sections flow into each other without hard cuts.
- Section order is fixed by the brief (`briefing/contexto.md`): fixed minimal navbar → hero stage with 6-edition selector → double kinetic-type marquee → sticky section in 3 narrative acts → bento grid of atmosphere/spec cards → editorial footer with oversized cropped type and the legal notices.

## Capabilities and Constraints

- **Scope:** one page only. No additional routes are planned.
- **Stack:** React + Vite + TypeScript + Tailwind CSS (v4). Animation only with Framer Motion and Lenis; **GSAP must not be installed**.
- **Packaging:** each Combo de 1L is a **bottle (garrafa)**, never a can ("lata").
- **Product assets:** the real transparent bottle photos live in `public/produtos/<slug>.png`. `BottleVisual` falls back to the stylized SVG render whenever a photo is missing. Every photo is normalized with `scripts/normalize-bottles.py`: trim at alpha > 15, bottle 1760px tall, centered on a 600×1800 transparent canvas. Originals are kept in `assets/produtos-originais/`.
- **Logo:** the official vector logo is stacked (MANSÃO / alien + machetes / MAROMBA). `scripts/build-logo.py` builds the web versions from `assets/logo-original.svg`: `public/logo.svg` (full) and `public/logo-simbolo.svg` (symbol only). Both use `currentColor` (`#F5F5F7`) and have no background. The navbar pairs the symbol with the "MANSÃO MAROMBA" type; the footer uses the full logo, small and muted.
- **Performance:** 60fps target, mobile-first. Animate only `transform` and `opacity`, never heavy `filter`/`blur`.
- **Layout:** the root container uses `overflow-x: clip`, never `overflow-x: hidden`, which would break `position: sticky`.
- **Interactivity:** the active flavor is global state. The hero selector drives it, and the navbar reflects it.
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
- **Visual references:** `briefing/ref-1.jpg` … `ref-5.jpg` and the scrollytelling reference described in `briefing/referencias.md`.

## Evidence on Hand

- Brief and real copy: `briefing/contexto.md`, `briefing/referencias.md`.
- Visual references: `briefing/ref-1.jpg` to `briefing/ref-5.jpg`.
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

- Respect `prefers-reduced-motion`: provide a calm, fully readable experience without scroll-driven or looping motion.
- Mobile-first; the narrative must work on small touch screens.
- The 18+ responsible-drinking notice is always present in the footer.
