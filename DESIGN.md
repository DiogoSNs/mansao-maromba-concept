---
name: Mansão Maromba (concept)
description: The night's access wristband. Six 1L editions, six wristband colors, one matte black night.
colors:
  ink: "#050505"
  surface: "#0f0f11"
  surface-raised: "#151518"
  fg: "#f5f5f7"
  muted: "#a1a1aa"
  line: "rgb(255 255 255 / 0.08)"
  combo-amber: "#f5b82e"
  darkness-violet: "#a855f7"
  colors-berry: "#ff2a5f"
  maca-acid: "#39ff14"
  tigrinho-orange: "#ff6b00"
  mago-sky: "#38bdf8"
typography:
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(4.75rem, 25.5vw, 15.5rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 10vw, 7.5rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "0em"
  sheet-title:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  title:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 4.8vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0em"
  card-title:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0em"
  marquee-print:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  marquee-print-sm:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  card-name:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  card-name-phone:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  body-lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "0em"
  body-phone:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "0em"
  body-small:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.08em"
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.12em"
    fontFeature: "tnum"
  strip-print-phone:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.12em"
    fontFeature: "tnum"
  data-micro:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.12em"
    fontFeature: "tnum"
  data-nano:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.12em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  gap-tight: "8px"
  gap: "12px"
  gutter-phone: "12px"
  gutter: "16px"
  gutter-desktop: "40px"
  section: "96px"
  section-desktop: "128px"
components:
  edition-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    typography: "{typography.card-name}"
    rounded: "{rounded.none}"
    padding: "12px 14px 16px"
    height: "5.75rem"
  edition-card-hover:
    backgroundColor: "{colors.surface-raised}"
  button-chamfer:
    backgroundColor: "{colors.fg}"
    textColor: "{colors.ink}"
    typography: "{typography.card-name}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "40px"
  button-ghost-hover:
    textColor: "{colors.fg}"
  stub-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.none}"
    padding: "24px"
  acts-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "4.5rem"
  wristband-strip:
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "16px 0"
    width: "180vw"
---

# Design System: Mansão Maromba (concept)

## Overview

**Creative North Star: "The Night's Access Wristband"**

Every edition is a wristband color, and picking one straps the bottle in. The page is a matte black night (ink ground, near-black surfaces, hairline borders) where full color is earned by choice. Before a choice, the night is neutral: the accent variable resolves to Bone and every place that shows editions shows the whole six-bottle lineup, none singled out. After a choice, only that edition is live and the others drop to dimmed color codes. The material reference is the Tyvek event wristband: flat-filled, perforated along both long edges, printed with repeated text, finished with a die-cut tab. That object gives the site its strips, its card stubs, its chamfered controls, its cut corners and the band looped around the bottle neck.

Type is poster-loud and data-quiet. Anton carries every headline, the clock times and the one call to action, at sizes that crowd the viewport and let bottles overlap the letters. Inter carries sentences and, through the `.label` class, every short word label. JetBrains Mono, through the `.data` class, is held to serials, specs and the printed text of a wristband. A single `--accent` custom property, set on the page root and overridden per card, flows the chosen edition's color through selection highlights, focus rings, the navbar tab, strips, stub bars, chapter ticks and a low atmospheric glow, so switching an edition re-colors the night in one move.

This system rejects the category default of a dark stage with floating products and one loud neon glow. The orbiting-bottles composition survives only as the hero's initial "O de sempre" overview state, and the glow survives only as a low, active-only wash in the active edition's color (the static rim light on dark-bodied bottle photos is object lighting for legibility, not atmosphere). It also rejects anything rounded, glossy or cute in the interface: chrome corners are square or die-cut, never radiused.

**Key Characteristics:**
- Matte ink ground with tonal near-black surfaces and 8% white hairlines; no gradients on surfaces.
- Neutral overview (accent = Bone, lineup of six), one live accent in focus, carried by `--accent`.
- Wristband material: flat accent fill, perforated dot edges, repeated print, die-cut tabs and chamfers.
- Anton at crowding scale with tight leading (0.8 to 0.96), opened to 1.4 where stacked lines can carry Ã or Ç; Inter labels for words; mono only for data.
- Zero border radius on interface elements; shape comes from clip-path cuts.
- A fixed film-grain overlay (7% opacity) over the whole page.
- Motion pending: Phase 1 is static by design; Phase 2 (Framer Motion and Lenis) is not built and has no tokens.

## Colors

A matte, almost colorless night whose only saturated color is the edition the visitor has chosen, or the full six-color lineup before a choice.

### Primary (edition accents)
- **Combo Amber** (#f5b82e): Edition 001, Whisky + Combo.
- **Darkness Violet** (#a855f7): Edition 002, Whisky Double Darkness.
- **Colors Berry** (#ff2a5f): Edition 003, Whisky Colors Berry.
- **Maçã Acid Green** (#39ff14): Edition 004, Whisky Maçã Verde.
- **Tigrinho Orange** (#ff6b00): Edition 005, Whisky Tigrinho.
- **Mago Sky** (#38bdf8): Edition 006, Gray Mago Loko.

Each accent lives in the edition data and reaches the page through `--accent` (or `--b` inside the bottle drawing). Before any edition is chosen, `--accent` is Bone (#f5f5f7), so strips, focus rings and the navbar tab are monochrome.

### Neutral
- **Ink** (#050505): Page ground, print color on accent strips, text on the chamfer button, the mix target for darkening accents.
- **Surface** (#0f0f11): Edition cards, stub cards, the dark marquee strip.
- **Surface Raised** (#151518): Hover fill on inactive edition cards only.
- **Bone** (#f5f5f7): Primary text, the light marquee strip, the chamfer button fill, the neutral accent.
- **Ash** (#a1a1aa): Secondary text, labels, inactive serials; also the outline stroke on act numerals.
- **Hairline** (rgb(255 255 255 / 0.08)): Every border and divider, and the base bar of the neutral index card.

### Named Rules
**The Neutral Until Chosen Rule.** With no edition chosen, no single edition is featured: `--accent` is Bone, and the hero orbit, the acts stage, the phone acts band and the bento sheet all show the six-bottle lineup at equal weight. Once one is chosen, only it renders at full color; other editions' marks drop to 35% opacity (recovering to 70 to 80% on hover) and their names to 55% Bone.

**The Accent Through One Variable Rule.** Accent color reaches an element only through `--accent` (root for the chosen edition, per-element override for a card or swatch that represents a specific edition). Tints and shades are `color-mix(in oklab, var(--accent) N%, …)`, never a new hex.

## Typography

**Display Font:** Anton (fallback Arial Narrow, sans-serif). A condensed poster grotesque, always uppercase, that fills the frame.
**Body and Label Font:** Inter (fallback ui-sans-serif, system-ui). Plain and quiet for sentences; at 500 weight, uppercase and tracked, it is the `.label` class for every word label.
**Data Font:** JetBrains Mono (fallback ui-monospace). The `.data` class: uppercase, 0.12em tracking, tabular numerals.

### Hierarchy
- **Display** (Anton 400, clamp(4.75rem, 25.5vw, 15.5rem), line-height 0.84, -0.005em): the hero "MANSÃO / MAROMBA". The tilde of MANSÃO sits on the top line, so the tight leading is safe. In focus state the edition name uses leading 0.96 (plus 0.42em under a top line containing Ç, per the Cedilla Clearance Rule), sized by its longest line (`min(15rem, 94vw / (chars × 0.56), 30svh)`), second line in accent.
- **Headline** (Anton 400, clamp(3rem, 10vw, 7.5rem), line-height 0.88): single-line section headings such as "Ficha da noite".
- **Sheet Title** (Anton 400, clamp(2.75rem, 7vw, 5rem), line-height 1.4): the bento sheet heading, either the active edition's name or "Seis edições, um litro cada." It wraps to two or more lines and can carry Ã or Ç, so it takes the open leading.
- **Title** (Anton 400, clamp(2.5rem, 4.8vw, 5rem), line-height 0.9): act titles.
- **Card Title** (Anton 400, 1.875rem, line-height 0.95): small bento card headings.
- **Marquee Print** (Anton 400, 2.5rem phone / 3.5rem from 640px / 5.25rem from 768px, line-height 1, 0.02em): the repeated print on the two marquee strips.
- **Card Name** (Anton 400, 0.9375rem phone / 1.125rem from 768px, line-height 1, 0.02em): edition card names in the hero bar and index-row names; the chamfer CTA uses Anton at 1rem / 1.125rem with 0.04em. The navbar wordmark is Anton at 1.125rem / 1.5rem from 640px, 0.01em.
- **Clock** (Anton 400, 1.5rem band and timeline / 3rem stage): night times ("22:47", "01:30", "04:12") read as display numerals, not data.
- **Body Lead** (Inter 400, 1.25rem phone / 1.75rem desktop, line-height 1.375, max 26ch, Bone at 85%): act copy; bento sheet taglines use 1.125rem.
- **Body** (Inter 400 to 500, 0.9375rem phone / 1rem to 1.25rem wider, line-height 1.375): hero taglines; the overview tagline is 0.9375rem on phones, 1rem from 768px.
- **Body Small** (Inter 400, 0.875rem, line-height 1.625, max 34ch, Ash): sub-lines and the footer disclaimer.
- **Label** (Inter 500, 0.75rem, line-height 1.5, uppercase, 0.08em): word labels such as "Combo de 1L", "Escolha uma edição", "Hora da noite", chapter names, definition terms, the ghost button and "Voltar ao topo".
- **Data** (JetBrains Mono, 0.75rem, 0.12em, uppercase, tabular): serials ("Nº 002 / 006"), specs ("1L // EXTRA INTENSO"), counts, the +18 mark, and wristband print. Bold at 0.875 to 1rem for the hero serial corner.
- **Strip Print** (JetBrains Mono 700, 0.8125rem phone / 1rem from 640px / 1.25rem from 768px, 0.12em): the focus-state hero strip; other strips default to 0.875rem / 1.125rem bold.
- **Data Micro** (JetBrains Mono, 0.6875rem): index specs, the phone navbar indicator and edition card serials from 768px.
- **Data Nano** (JetBrains Mono, 0.625rem): edition card serials on phones, the smallest step on the ramp.

Outsized numerals in the acts (Anton, clamp(5.5rem, 22vw, 12rem), line-height 0.8) render as outline only: transparent fill with a 1.5px Ash text stroke.

### Named Rules
**The Mono Is Data Rule.** JetBrains Mono carries serials, specs and wristband print only. A word is a `.label` in Inter; a heading or a time at scale is Anton.

**The Cedilla Clearance Rule.** Anton's cedilla drops about 0.5em below the baseline, and its tilde rises above the cap height. Stacked Anton lines that can contain diacritics take leading of 1.4 or more. Tight leading (0.8 to 0.96) is allowed only for a single line, for accent-free lines, or where the only accent is a tilde on the top line (the hero "MANSÃO / MAROMBA" at 0.84). The hero focus title keeps 0.96 and instead gives a top line containing Ç its own 0.42em bottom padding, counting it as at least 6 characters when sizing so it still fits (edition 04, "MAÇÃ / VERDE"). Audit test: at 390px wide, no cedilla or tilde touches the line next to it.

## Layout

Mobile-first, full-bleed, single column of sections with one sticky split. Page gutters are 12px on phones, 16px from 640px, 40px from 768px (act text 20 / 32 / 64 / 96px). Grid gaps are 8px (phone edition bar) and 12px (desktop edition bar, bento). Content sections use 96px phone / 128px desktop vertical rhythm; the hero is a full `100svh` stage (minimum 40rem phone, 46rem desktop) under a fixed 64px / 76px navbar.

- **Hero:** stage fills the remaining height; the six-card edition bar is pinned to its bottom, 3 by 2 on phones, 6 across from 768px, always visible without scrolling. Corner data sits at 32px / 40px insets on desktop.
- **Marquee:** a 19 / 23 / 30rem tall band where two wristband strips cross at -4° and 3°, 180vw wide so they bleed past both edges.
- **Acts:** on phones, a 4.5rem band sticks under the navbar (top 64px) carrying the bottle or lineup ticks, the current act and its time. From 768px, a 5:7 split: the left stage is `position: sticky` at full viewport height with a hairline right border, the right column stacks three acts at min 78svh each, separated by hairlines.
- **Bento:** a single column on phones, where the overview lineup is a 6-column grid of bottles capped at 34rem wide (6px gaps, 12px from 640px) so all six fit without clipping. From 768px, 4 columns, rows minmax(17rem, auto); the sheet card spans 2 by 2 (min 30rem), the index spans 2, the strip card and the timeline card take one column each.
- **Footer:** a four-part info row (full stacked logo, disclaimer, +18 notice, "Voltar ao topo"; one column on phones, `auto 1fr auto auto` from 768px), with 40px bottom padding on phones and 80px from 768px so the tilde of the giant type clears the notices; then "MANSÃO MAROMBA" at 13.1vw, leading 0.8, cropped by the bottom edge (-0.28em).

Breakpoints are Tailwind defaults (640 / 768 / 1024px) plus `xs` at 400px. The root uses `overflow-x: clip` so strips can overflow without breaking sticky.

## Elevation & Depth

Surfaces are flat and tonal: ink ground, surface cards, hairline borders, no surface shadows. Depth belongs to objects on the stage (bottles and strips), which cast soft, long, downward black shadows as if lit from above. Bottle photos with a black body (editions 001 and 002, `darkBody` in the edition data) would vanish into Ink, so they also carry a static rim light. The neck band gets its depth from layering, not shadow: a darker back arc behind the neck, the bottle, then the front arc and tail. A fixed fractal-noise grain at 7% opacity sits above everything.

**Shadow Vocabulary**
- **Strip lift** (`0 24px 48px rgb(0 0 0 / 0.55)`): every wristband strip.
- **Bottle cast** (`drop-shadow`, from `0 20px 24px rgb(0 0 0 / 0.7)` for lineup bottles to `0 40px 48px rgb(0 0 0 / 0.8)` for the focus bottle): offset grows with bottle size.
- **Rim light** (on the photo itself, dark-bodied editions only): `drop-shadow(0 0 1px rgb(245 245 247 / 0.5)) drop-shadow(0 0 12px color-mix(in srgb, var(--b) 32%, transparent))`, a hairline Bone edge plus a tight halo in the edition color.

**Glow** (active only): the hero glow is a radial `color-mix` of `--accent` at 14% falling to 4% at half radius, clear by 72%; the acts stage glow is `var(--accent)` at 12%, clear by 70%. Neither exists in the overview.

**Rim halo** (dark-bodied photos only, every state): behind the bottle, a Bone core `radial-gradient(42% 40% at 50% 56%, rgb(245 245 247 / 0.13), transparent 72%)` over `radial-gradient(closest-side, color-mix(in srgb, var(--b) 20%, transparent), transparent)`, bleeding 30% past each side of the frame.

### Named Rules
**The Objects Cast, Surfaces Don't Rule.** Shadows go on bottles and strips only. Cards, buttons and the navbar stay flat; the navbar separates from content with an ink-to-transparent gradient, not a shadow.

**The Low Glow Rule.** Atmospheric glow is allowed only behind the active edition's bottle, at no more than 14% accent at its center, so the ground still reads black.

**The Static Rim Light Rule.** A bottle photo whose body is black gets the rim light and rim halo above, and only such photos (the SVG placeholder and light-bodied photos never do). It is lighting for legibility, attached to the object and present in every state; it is never animated, pulsed or used as atmosphere.

## Shapes

Interface corners are square (0px radius). Form language comes from die-cuts made with `clip-path`, all borrowed from the wristband:

- **Tab cut** (`polygon(0 0, 100% 0, calc(100% - 0.9rem) 50%, 100% 100%, 0 100%)`): a notched right end, for color swatches in the navbar indicator and the bento index.
- **Chamfer** (`polygon(0.6rem 0, 100% 0, calc(100% - 0.6rem) 100%, 0 100%)`): opposite corners cut, the primary button.
- **Stub cut** (`polygon(0 0, calc(100% - 1.25rem) 0, 100% 1.25rem, 100% 100%, 0 100%)`): one top-right corner cut, every bento card.
- **Perforation** (radial dots 1.2px at 9px intervals, inset 5px from each long edge, ink at 50%): both long edges of every strip.
- **Base bar:** a flat accent bar on the bottom edge of cards, the stub of the wristband: 4px idle, 6px active or hovered, 6px on bento cards.
- **Square markers:** chapter ticks (1px by 24px) and timeline dots (6px squares) in accent; never circles.

### Named Rules
**The Die-Cut Rule.** Interface shape is cut, never rounded. A new element takes one of the cuts above or stays square. Drawn objects (the bottle, its cap, the band's arcs) keep their physical curves.

## Components

### Wristband Strip (signature)
A Tyvek access band that crosses the screen. Flat fill (default `--accent`), ink print, rotated -7° by default (-9° in the bento card, -4° and 3° in the marquee), 180vw wide and centered so both ends bleed off-screen, perforated on both long edges, strip-lift shadow. The print is one string repeated six times in bold `.data` (Anton in the marquee), with 0.9em spacing; it is `aria-hidden`, and the parent exposes the real text to screen readers. Marquee variants: Bone strip with ink print, and Surface strip with accent print and hairline borders.

### Neck Band (signature)
The wristband looped on the bottle neck, drawn in the bottle's 120 by 360 coordinate system. Two geometries, picked by what the frame shows: on the SVG placeholder it rings the thin neck (center 60,62, radii 17 by 5.5, stroke 9, rotated -8°); on a product photo it hugs the recess just under the wide PET cap at about 16% of the height (center 60,59, radii 29.5 by 4.5, stroke 8, rotated -4°), clear of the label text, with the die-cut tail scaled to the stroke. Three layers: a back arc (accent mixed 55% into Ink, z 0) behind the bottle (z 1), then a front arc in full accent with a dashed perforation line and a die-cut tail (accent 85% into Ink, z 2). Used on the focus bottle, the acts stage bottle and the bento sheet bottle.

### Edition Card (signature, primary control)
A toggle button in the hero bar. Surface fill, hairline border, square corners, 60px tall on phones / 92px from 768px. Serial top-left in data nano / data micro from 768px (Ash, accent when active), name bottom-left in Anton, a 1:3 bottle peeking from the bottom-right at 8° (desktop only), and a base bar in the edition's color.
- **Idle:** Surface, base bar 4px at full opacity.
- **Hover:** Surface Raised fill; base bar grows to 6px.
- **Active (`aria-pressed`):** fill is 13% accent mixed into Surface, border accent at 45%, serial in accent, base bar 6px. Pressing it again returns to the overview.
- **Dimmed (another edition active):** name at 55% Bone, bottle and base bar at 35% opacity, recovering on hover.
- **Focus:** global 2px `--accent` outline at 3px offset.

### Chamfer Button (primary action)
Bone fill, ink Anton label (0.04em), chamfer cut, 40px / 44px tall, 16 to 28px horizontal padding. Hover: fill becomes `--accent`. Used once, for "Explorar" in the navbar.

### Ghost Button
Ink at 60% with hairline border, Ash `.label`, 40px tall, a 14px stroke icon. Hover: border Bone at 30%, label Bone, icon `--accent`. Used for "Todas as edições" in focus state.

### Stub Card (bento)
Surface fill, hairline border, stub-cut corner, 24px padding (36px on the sheet from 768px), and a 6px base bar in its own `--accent` (Hairline for the index card). The sheet shows the active edition (Anton name, Inter tagline, `.label` terms with `.data` values, banded bottle) or, in the overview, the six-bottle lineup.

### Edition Index Row
A list button inside a stub card: tab-cut swatch (36 by 12px), serial in data, Anton name, spec in data micro from 640px. Hover: 3% white wash. Active: name in accent. Inactive swatches dim to 35% when another edition is active.

### Acts Timeline Card
A stub card with an Anton card title and an ordered list on a hairline left rule: 6px square accent dots, Anton times, `.label` act names.

### Acts Band (phones)
Sticky under the navbar, 4.5rem, Ink at 95% with hairline top and bottom borders. Left: the active bottle cropped at -6°, or six 4 by 24px lineup ticks in the overview. Center: act number in data and title in `.label`. Right: the time in Anton.

### Navbar
Fixed, 64px / 76px tall, transparent over an ink-to-transparent top gradient. Left: the logo symbol (28px / 36px / 40px tall) beside "MANSÃO MAROMBA" in Anton (gap 8px / 10px); center indicator with a tab-cut swatch in `--accent` (35% when nothing is chosen), the serial or count in `.data` and the name in `.label`; chamfer button right.

### Bottle
A 1:3 frame holding the edition's product photo (`/produtos/<slug>.png`, `object-contain`), falling back to the SVG placeholder while it is missing or fails to load. Photos are normalized by `scripts/normalize-bottles.py` to a transparent 600 by 1800 canvas with the bottle 1760px tall and centered, so every edition sits at the same scale. Takes the neck band when `banded` (photo or SVG geometry to match). Always cast with a bottle drop-shadow; dark-bodied photos add the static rim light.

### Brand Logo
The official mark, rendered as a CSS mask over `currentColor` so it takes the text color: `symbol` (`/logo-simbolo.svg`, 561:539) or `full` (`/logo.svg`, the stacked MANSÃO / symbol / MAROMBA, 561:870), sized by height. Decorative unless given a label. The navbar carries the symbol in Bone; the footer carries the full logo small (96px / 112px tall) in Ash at 70%, labeled "Mansão Maromba".

## Do's and Don'ts

### Do:
- **Do** route every edition color through `--accent` and tint with `color-mix(in oklab, var(--accent) N%, …)`.
- **Do** keep the overview neutral: `--accent` at Bone (#f5f5f7) and the six-bottle lineup wherever editions appear.
- **Do** dim non-active editions to 35% opacity and their names to 55% Bone once one is chosen.
- **Do** keep interface corners square; cut shapes with the tab cut, chamfer or stub cut.
- **Do** separate surfaces with Hairline (rgb(255 255 255 / 0.08)) borders and tonal steps from Ink (#050505) to Surface (#0f0f11).
- **Do** set Anton uppercase at 0.8 to 0.96 leading for single-line or accent-free display, headlines and times, and let bottles overlap the letters.
- **Do** open stacked Anton lines that can carry Ã or Ç to leading 1.4 or more.
- **Do** set word labels in `.label` (Inter 500, 0.75rem, uppercase, 0.08em).
- **Do** let strips bleed past both viewport edges, relying on the root's `overflow-x: clip`.
- **Do** keep the accent glow low (14% at center or less) and only behind the active edition.

### Don't:
- **Don't** add border-radius to interface elements.
- **Don't** put shadows on cards, buttons or the navbar; shadows belong to bottles and strips.
- **Don't** feature a single edition at full color in the overview, or show two editions at full color in focus.
- **Don't** hard-code an edition hex in a component; use `--accent`.
- **Don't** use mono for words, sentences, headings or labels; it is for serials, specs and wristband print.
- **Don't** call the product a can or an "energético"; the object drawn is always a 1L bottle.
- **Don't** rebuild the category default (floating products, one loud neon glow) beyond the hero's overview orbit.
- **Don't** introduce motion tokens before Phase 2; motion is pending and comes from Framer Motion and Lenis only.
