---
name: Mansão Maromba (concept)
description: The night's access wristband, under an eclipsed planet. Six 1L editions, six colors, one cinematic night sky.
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
    fontSize: "clamp(4.75rem, min(25.5vw, 27.5svh), 15.5rem)"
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
    fontSize: "clamp(2.5rem, 5.6vw, 4.5rem)"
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
    padding: "12px 14px 14px"
    height: "5.75rem"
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
  spotlight-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.none}"
    padding: "24px"
  wristband-strip:
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "16px 0"
    width: "180vw"
  act-tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.fg}"
    typography: "{typography.data-micro}"
    rounded: "{rounded.none}"
    padding: "0 10px"
    height: "32px"
---

# Design System: Mansão Maromba (concept)

## Overview

**Creative North Star: "The Night's Access Wristband"**, staged under an eclipsed planet.

Every edition is a color of the night, and picking one lights the whole sky in it. The page is a nocturnal cosmos: an ink ground rendered as a live Canvas 2D starfield (three depths of stars, cosmic dust, slow asteroid fragments, a rare shooting star), a nebula wash tinted by the active edition, and in the hero an eclipsed dark planet with a backlit rim and a quiet metallic saucer casting a soft volumetric beam. Surfaces stay near-black with hairline borders, and full color is earned by choice. Before a choice, the night is neutral: the accent resolves to Bone and every edition-carrying surface shows the whole six-bottle lineup at equal weight. After a choice, only that edition is live; the others drop to dimmed color codes, and the nebula, planet rim and stage glows fade into its color.

The wristband survives as material, not costume: the two crossed marquee strips and the strip that sweeps behind the focused bottle are flat-filled, perforated, repeat-printed Tyvek bands, and the chamfered "Explorar" button keeps the die-cut. The drawn neck band and the tab-cut swatches were removed in Phase 2: they read as stickers, not objects.

Type is poster-loud and data-quiet. Anton carries every headline, the night clock and the one call to action, at sizes that crowd the viewport and let bottles cross the letters in layers. Inter carries sentences and, through `.label`, every word label. JetBrains Mono, through `.data`, is held to serials, specs, counts and wristband print. One `--accent` custom property, set on the page root and overridden per card, flows the chosen edition's color through selection, focus rings, the navbar dot and progress line, strips, card base lines, chapter rails and outlines; a registered `--glow` follows it with a 1.1s color transition wherever light should fade rather than cut.

Motion is Phase 2 and lives entirely in Framer Motion and Lenis. The page is one continuous shot: a shared-layout bottle travels from its orbit to center stage, Lenis-smoothed scroll drives a single progress value through three distinct act scenes, and the same bottle hands off to the spec sheet.

**Key Characteristics:**
- Live night sky (Canvas 2D, 60fps, pauses when hidden) over ink; edition-tinted nebula kept low so the ground still reads black.
- Neutral overview (accent = Bone, lineup of six), one live accent in focus, carried by `--accent` and faded by `--glow`.
- Wristband material on strips and the chamfer only; card and rail indicators are clean lines and glowing dots.
- Anton at crowding scale with tight leading (0.82 to 0.96), opened where stacked lines carry Ã, Ç or É; Inter labels for words; mono only for data.
- Zero border radius on interface surfaces; the round exceptions are indicator dots, wave bars and drawn objects.
- Pointer parallax in layers (desktop), scroll-velocity response (marquee and star streaks), and reduced-motion fallbacks for every moving part.
- A fixed film-grain overlay (7% opacity) over the whole page.

## Colors

A matte, almost colorless night whose only saturated color is the edition the visitor has chosen, or the full six-color lineup before a choice.

### Primary (edition accents)
- **Combo Amber** (#f5b82e): Edition 001, Whisky + Combo.
- **Darkness Violet** (#a855f7): Edition 002, Whisky Double Darkness.
- **Colors Berry** (#ff2a5f): Edition 003, Whisky Colors Berry.
- **Maçã Acid Green** (#39ff14): Edition 004, Whisky Maçã Verde.
- **Tigrinho Orange** (#ff6b00): Edition 005, Whisky Tigrinho.
- **Mago Sky** (#38bdf8): Edition 006, Gray Mago Loko.

Each accent lives in the edition data and reaches the page through `--accent` (or `--b` inside a bottle frame). Before any edition is chosen, `--accent` is Bone (#f5f5f7). The canvas nebula reads the same accent as a prop and eases toward it on its own (about 1s).

### Neutral
- **Ink** (#050505): page ground and canvas clear color, print color on accent strips, text on the chamfer button, the mix target for darkening accents.
- **Night Blue** (rgb 34 40 78): canvas only; the cool half of the nebula, mixed 60% into the accent for the deep blob so the sky never goes monochrome.
- **Surface** (#0f0f11): edition cards (92%), spotlight cards (88%), the dark marquee strip, act tags.
- **Bone** (#f5f5f7): primary text, the light marquee strip, the chamfer button fill, the neutral accent.
- **Ash** (#a1a1aa): secondary text, labels, inactive serials; the outline stroke of Act 01's second line (70%).
- **Hairline** (rgb(255 255 255 / 0.08)): every border and divider.

### Named Rules
**The Neutral Until Chosen Rule.** With no edition chosen, no single edition is featured in color: `--accent` is Bone, and the hero orbit, the act formation and the bento sheet show the six-bottle lineup at equal weight. The acts still need a protagonist for scenes 02 and 03; with nothing chosen it is edition 001 lit in Bone, never in its own amber. Once one is chosen, only it renders at full color; other editions' marks drop to 30 to 40% opacity (recovering on hover) and their names to 55% Bone.

**The Accent Through One Variable Rule.** Accent color reaches an element only through `--accent` (root for the chosen edition, per-element override for a card or row that represents a specific edition), or through `--glow` where it should fade. Tints are `color-mix(in oklab, var(--accent) N%, …)`, never a new hex.

**The Glow Follows Rule.** `--glow` is a registered `<color>` (`@property`) that transitions over 1.1s on `cubic-bezier(0.22, 1, 0.36, 1)`. Only small subtrees opt in with `.glow-shift` (hero cosmos, hero glow, acts stage, bento sheet and manifesto card): transitioning an inherited variable on the root would restyle the whole page every frame.

## Typography

**Display Font:** Anton (fallback Arial Narrow, sans-serif). A condensed poster grotesque, always uppercase, that fills the frame.
**Body and Label Font:** Inter (fallback ui-sans-serif, system-ui). Plain and quiet for sentences; at 500 weight, uppercase and tracked, it is the `.label` class for every word label.
**Data Font:** JetBrains Mono (fallback ui-monospace). The `.data` class: uppercase, 0.12em tracking, tabular numerals.

All three are self-hosted WOFF2 in `public/fonts` (latin and latin-ext subsets; Inter and JetBrains Mono as variable files), with no third-party requests. Anton and Inter latin are preloaded; Anton uses `font-display: block` so the hero title never flashes in the fallback, the others `swap`.

### Hierarchy
- **Display** (Anton 400, clamp(4.75rem, min(25.5vw, 27.5svh), 15.5rem); in the wide composition clamp(4.75rem, min(19vw, 27.5svh), 15.5rem); line-height 0.84, -0.005em): the hero "MANSÃO / MAROMBA". The svh cap only bites on short screens (1024 by 768), so the title never fills more than about two thirds of the stage. In focus state the edition name uses leading 0.96 (plus 0.42em under a top line containing Ç), sized by its longest line (`min(15rem, 94vw / (chars × 0.56), 30svh)`), second line in accent.
- **Act Type** (Anton 400, desktop `min(13vw, 58vw / (chars × 0.5), 25svh)`, phone `88vw / (chars × 0.5)`, line-height 0.88): the giant two-line backdrop of each act. Act 01: solid Bone at 90% over an Ash outline line. Act 02: solid Bone with a 2px accent outline echo offset 0.035em, plus an accent outline copy of line two drawn above the bottle so the bottle crosses the words in layers. Act 03: Bone outline at 45% over a solid accent line, the second line padded 0.12em for the acute in "ATÉ".
- **Headline** (Anton 400, clamp(3rem, 10vw, 7.5rem), line-height 0.88): "Ficha da noite".
- **Sheet Title** (Anton 400, clamp(2.5rem, 5.6vw, 4.5rem), line-height 1.4): the bento sheet heading; it wraps and can carry Ã or Ç.
- **Night Clock** (Anton 400, desktop clamp(4.5rem, 7.2vw, 8rem), phone 3.1rem, line-height 0.82): one clock that rolls with scroll; each digit sits in a fixed 0.52em cell (colon 0.26em) so Anton does not jitter while numbers change.
- **Card Title** (Anton 400, 1.875rem, line-height 0.95): small bento card headings; Act 01 pillars use Anton 1.5rem.
- **Marquee Print** (Anton 400, 2.5rem phone / 3.5rem from 640px / 5.25rem from 768px, line-height 1, 0.02em).
- **Card Name** (Anton 400, 0.9375rem phone / 1.125rem from 768px, line-height 0.95, 0.02em): edition card names (two lines allowed), selector rows (1.125rem), the chamfer CTA (1rem / 1.125rem, 0.04em) and the navbar wordmark (1.125rem / 1.5rem, 0.01em).
- **Body Lead** (Inter 400, 0.9375rem phone / 1.25rem desktop, line-height 1.375, max 30ch, Bone at 85%): act copy; bento taglines 1.125rem.
- **Body** (Inter 400 to 500, 0.9375rem to 1.25rem): hero taglines.
- **Body Small** (Inter 400, 0.875rem, line-height 1.625, max 34ch, Ash): sub-lines and the footer disclaimer.
- **Label** (Inter 500, 0.75rem, uppercase, 0.08em): word labels, act titles in the copy column, spec terms, the ghost button and "Voltar ao topo".
- **Data** (JetBrains Mono, 0.75rem, 0.12em, uppercase, tabular): serials ("Nº 002 / 006"), specs, counts, act numbers, the +18 mark, rail labels and wristband print.
- **Strip Print** (JetBrains Mono 700, 0.8125rem / 1rem / 1.25rem): the focus-state hero strip.
- **Data Micro** (0.6875rem) and **Data Nano** (0.625rem): tags, card serials, HUD labels.

### Named Rules
**The Mono Is Data Rule.** JetBrains Mono carries serials, specs, counts and wristband print only. A word is a `.label` in Inter; a heading or a time at scale is Anton.

**The Diacritic Clearance Rule.** Anton's cedilla drops about 0.5em below the baseline; its tilde and acute rise above the cap height. Stacked Anton lines that can contain them take leading of 1.4, or keep tight leading and give the affected line its own padding (0.42em under a top-line Ç in the hero focus, 0.12em above a bottom-line É in Act 03). Audit test: at 390px wide, no diacritic touches the line next to it.

## Layout

Mobile-first, full-bleed, one column of sections with one long sticky stage. Page gutters are 12px phones, 16px from 640px, 40px from 768px. The hero is a full `100svh` stage (minimum 40rem phone, 46rem desktop) under a fixed 64px / 76px navbar.

- **Hero:** cosmos layer (planet `min(40vw, 70svh)` desktop, `min(108vw, 54svh)` phone; saucer top 10%), then the orbit or focus stage, then the six-card edition bar pinned to the bottom (3 by 2 below 1024px, 6 across from 1024px, where every name fits), always visible without scrolling. Corner data at 32px / 40px insets in the wide composition.
- **Marquee:** a 19 / 23 / 30rem band where two strips cross at -4° and 3°, 180vw wide; it sits above the acts (z 20), so the bottle descending into Act 01 passes under the strips.
- **Acts:** a 420svh section with a `position: sticky` full-viewport stage. Desktop: chapter rail at 2.5vw (36svh tall), act type from 9vw spanning up to 58vw, the copy column at the right (4vw inset, `min(27vw, 25rem)` wide), HUD frames 32px from the bottom corners. Phones: horizontal rail under the navbar, act type centered (Act 01 at 22% height, above the formation; Acts 02 and 03 at 37%, behind the bottle), the bottle zone between about 17% and 58% of the height, and the copy block from 60% down on an ink gradient, so the bottle never covers text.
- **Bento:** single column on phones; from 768px, 4 columns with rows minmax(18rem, auto): sheet 2 by 2, selector 2 wide, manifesto and timeline one column each.
- **Footer:** a four-part info row (full stacked logo, disclaimer, +18 notice, "Voltar ao topo") on 70% ink, then "MANSÃO MAROMBA" at 13.1vw, leading 0.8, cropped by the bottom edge.

Breakpoints are Tailwind defaults (640 / 768 / 1024px) plus `xs` at 400px, and the custom `wide` variant: 768px or more **and** aspect ratio at least 4:5. The hero's open orbit, corner data and stage layout of the acts (`useIsDesktop`) follow `wide`, not width alone, so portrait tablets (768 by 1024, 1024 by 1366) keep the vertical phone composition they fit; only orbit slot 06 takes a tablet nudge (71%, 88%) to clear the tagline. The root uses `overflow-x: clip`, never hidden, so strips and bottles can overflow without breaking sticky.

## Elevation & Depth

Depth comes from layers of the night, not from surface shadows. Back to front: the canvas sky (nebula, three star depths moving 0.25 / 0.55 / 1 with the pointer, dust, asteroids), the hero planet and saucer, back-layer bottles, display type, front-layer bottles, interface. Each layer has its own parallax depth (planet 12px, saucer 30px, back bottles 0.6, front bottles 1.2, title 7px) on a shared pointer spring, and the hero layers rise at different speeds as it scrolls away.

**Shadow Vocabulary**
- **Strip lift** (`0 24px 48px rgb(0 0 0 / 0.55)`): every wristband strip.
- **Bottle cast** (`drop-shadow`, `0 8px 10px` in cards up to `0 40px 48px rgb(0 0 0 / 0.8)` for the focus and lead bottles).
- **Rim light** (dark-bodied photos only): `drop-shadow(0 0 1px rgb(245 245 247 / 0.5)) drop-shadow(0 0 12px color-mix(in srgb, var(--b) 32%, transparent))`, plus the rim halo behind.

**Light, not shadow:**
- **Planet rim:** a 2.2px gradient stroke in `--glow` (55% into white at the lit limb) plus a soft 10px stroke at 22%, a flare at -52° on the limb, and a ring halo at 20% `--glow`.
- **Hero glow** (active only): radial `--glow` 14% falling to 4% at half radius.
- **Act lights:** Act 01 a floor pool (Bone 8%) under the formation; Act 02 a lead halo (`--glow` 18%) and an accent contour cut from the bottle photo's own alpha (mask scaled 1.022, 1.5px blur, 80%); Act 03 a soft spotlight cone (Bone 18% to clear), a label pool (`--glow` 20%) and a vignette closing the stage (ink 82% at the edges).
- **Card light:** spotlight cards carry a 3.5% top highlight and, on hover, an accent spot (13%) that follows the pointer plus an accent edge lit only near it.

### Named Rules
**The Objects Cast, Surfaces Don't Rule.** Shadows go on bottles and strips only. Cards, buttons and the navbar stay flat; depth on cards is light (top highlight, spotlight, glowing edge).

**The Low Glow Rule.** Atmospheric color stays low so the ground reads black: nebula blobs at 8.5% or less, stage glows at 20% or less at their center.

**The Static Rim Light Rule.** A black-bodied bottle photo gets the rim light and halo in every state; it is never animated or used as atmosphere.

## Shapes

Interface surfaces are square (0px radius). The die-cut vocabulary is reduced to what reads as material:

- **Chamfer** (`polygon(0.6rem 0, 100% 0, calc(100% - 0.6rem) 100%, 0 100%)`): the "Explorar" button.
- **Perforation** (radial dots 1.2px at 9px, inset 5px, ink at 50%): both long edges of every strip.
- **Base line:** a 3px accent line on the bottom edge of edition cards (90% idle, 30% dimmed, full active).
- **Indicators:** round dots with a soft glow in `--accent` (navbar, selector rows, rail traveller), 1px rails, and wave bars with round caps. These are the only rounded marks in the interface.
- **Outline type** (`.text-outline`): transparent fill with a `--stroke` color at `--stroke-w`.

### Named Rules
**The No Sticker Rule.** No drawn bands on bottles, no tab-cut swatches, no stub-cut corners. A new indicator is a line, a dot or a frame; a new surface stays square.

## Motion

All motion is Framer Motion and Lenis. Animate `transform` and `opacity` only; every scroll-driven layer is promoted (`will-change`) so nothing repaints per frame.

**Timing family** (`src/lib/motion.ts`):
- `EASE_OUT` `[0.22, 1, 0.36, 1]` for entrances and copy; `EASE_IN` `[0.55, 0, 0.75, 0.06]` for exits (0.2 to 0.45s, everything at once).
- `SPRING_TRAVEL` (stiffness 125, damping 22, mass 1.1): bottle travel and swaps, heavy and nearly without overshoot.
- `SPRING_INDICATOR` (420 / 38): `layoutId` frames and rows.
- `SPRING_PARALLAX` (55 / 18 / 0.7): the shared pointer.
- Pose easing in the acts: `cubicBezier(0.65, 0, 0.35, 1)` between stops.

**Signature moments:**
- **Orbit to stage:** clicking an orbit bottle or a card sends that bottle along a shared `layoutId` to center (crossfade off, rotation interpolated); the other five leave outward (0.38s), the title fades, the strip sweeps in from the left (0.9s, 0.2s delay). Switching editions slides bottle and title in the direction the list moved; Esc, the ghost button or the active card send the bottle back to its slot while the rest of the lineup refills (shrinking delays 0.18 to 0.48s). ← and → step through editions in focus.
- **Card indicator:** the active frame is one `layoutId` element that slides between cards; hover lifts the card's bottle 6px and straightens it from 7° to 2°.
- **The three acts:** one progress value (`useScroll` over the 420svh section, offset start-end to end-end, through a light `useSpring`) drives ten pose stops per bottle. Entry (0 to 0.24): the lead bottle holds near viewport center while the stage rises beneath the marquee. Act 01 (to 0.46): the five others rise in and the formation opens into a fan. Act 02 (0.5 to 0.745): the others recede and fade, and the lead grows to 0.9 to 0.93 and tilts +14° across "SOM ALTO / LUZ BAIXA". Act 03: the lead tilts -8° into a macro crop under the spotlight. The clock rolls 22:47 → 01:30 → 04:12 through midnight, holding at each act; the rail fills and its dot lands on each number as that act composes.
- **Handoff:** the bento sheet bottle enters at -8° from above and settles, as if it left Act 03.
- **Marquee:** strips drift in opposite directions; scroll velocity multiplies the speed (up to 5×), scrolling up reverses them; they pause off-screen.
- **Idle loops:** orbit bottles bob ±1.4% on staggered 5.2 to 8.2s cycles; the saucer hovers and its beam breathes; the act 02 wave bars play only while Act 02 is on stage.

**Reduced motion:** `MotionConfig reducedMotion="user"` drops transform and layout animation (opacity stays), Lenis is off, pointer parallax is zero, loops stop, the canvas draws one static frame, and the acts become three stacked static stages, each in its composed pose.

## Components

### Cosmic Background (signature)
A fixed full-viewport Canvas 2D layer behind all content (`alpha: false`, DPR capped at 1.5). Stars are seeded deterministically in normalized coordinates (up to 460, by area) so a mobile URL-bar resize does not reshuffle the sky. Pointer parallax per depth, scroll-velocity streaks (stars stretch vertically up to 34px), drifting accent-tinted dust, 4 to 8 shaded asteroid polygons lit from the upper right, and a shooting star every 7 to 16s. The nebula is painted at 1/6 resolution into an offscreen canvas only when its color changes. Pauses on `visibilitychange`.

### Hero Cosmos
DOM layers over the canvas: the **Planet** (SVG: near-black radial body, fractal-noise crater texture clipped to the disc, a terminator shade, the `--glow` rim, limb flare and halo; promoted because its filter is expensive to paint) and the **Saucer** (SVG metallic hull, glass dome, seven rim lights, a core glow and a beam tinted 30% `--glow` into cool white). The stage floor darkens toward the edition bar.

### Orbit Bottle
Four nested layers, each with one job: parallax (pointer × depth, scroll rise and tilt), entrance/exit (variants with per-bottle order and direction), the shared `layoutId` element (carries the slot rotation), and the CSS bob. Each bottle sits in a thin orbit ring (back half dashed behind the body, front half solid over it, in 45% edition color into Bone) with a 15% halo in its own color, equal for all six.

### Wristband Strip (signature)
A Tyvek band crossing the screen: flat fill (default `--accent`, background-color fades 0.7s), ink print, rotated, 180vw wide so both ends bleed off-screen, perforated, strip-lift shadow. The print is four copies of one string moving on a promoted layer (`drift` in % of the print width per second; optional scroll-velocity factor). It is `aria-hidden`; the parent exposes the real text.

### Edition Card (signature, primary control)
A toggle button in the hero bar: Surface at 92% (no backdrop blur: over the animated sky it would be recomputed every frame), hairline border, square corners, 72px tall on phones / 92px from 768px. Serial top-left, name bottom-left in Anton (two lines allowed), the whole bottle inside the card at the right with breathing room (52px / 74px tall), and a 3px base line in the edition color.
- **Hover:** border to 45% accent, an accent light rising from the bottle corner, the bottle lifts and straightens.
- **Active (`aria-pressed`):** the shared `edition-active` frame (70% accent border over 12% accent fill) slides in; serial in accent. Pressing it again returns to the overview.
- **Dimmed:** name 55% Bone, bottle 40%, base line 30%, recovering on hover.
- **Keyboard:** Tab reaches each card; ← → Home End move focus along the bar (in focus mode the edition follows focus); Enter or Space toggles; Esc returns to the overview. Leaving focus by Esc or the ghost button returns focus to the card that was active, without scrolling. Pointer hover or focus prefetches that edition's stage photo.

### Spotlight Card (bento)
Surface at 88% (no backdrop filter), hairline border, square corners, 24px padding (36px on the sheet from 768px), a 3.5% top highlight, and the pointer spotlight (fill and edge) in its own `--accent`. Exposes the pointer through context so content can lean with it (the sheet bottle tilts up to 4° and shifts 10px).

### Spec Tile
Square icon cell (36px, hairline, Lucide icon at 1.75 stroke in accent) beside a `.label` term and a `.data` (or Anton for words) value, on 50% ink with a hairline border. Used in the sheet (Volume 1L, Servir Trincando, Perfil, Edição) and, larger (44px), in Act 03.

### Act Tag
A 32px chip: 60% ink, hairline border, `.data` micro text, optional 14px Lucide icon in accent (06 edições, 1L cada, +18; Volume 1L and the profile in Act 02).

### Progress Rail
Chapter navigation for the acts: a 1px Bone 12% line, the traveled part in accent, and a glowing dot that lands on each act number when that act composes. Numbers are buttons in `.data` (bracketed and in accent when current) that scroll there through Lenis. Vertical in the wide layout, horizontal under the navbar otherwise (73.6px from the top, 89.6px from 768px to clear the taller navbar); horizontally the line runs between the first and last number centers. Keyboard: arrows, Home and End move focus to the neighboring act and scroll there; `aria-current="step"` marks the current act.

### Sound Wave
46 bars in `scaleY` keyframes with deterministic heights, durations (0.42 to 0.97s) and offsets; the first 38% in accent, the rest Bone 30%. Paused (`data-playing="false"`) when Act 02 is off stage and stopped under reduced motion.

### Night Clock
See Typography. Written straight to the DOM from a motion value; no React render per frame.

### Chamfer Button (primary action)
Bone fill, ink Anton label, chamfer cut, 40px / 44px tall, a Lucide arrow that nudges on hover; the fill becomes `--accent` on hover and focus, 90% brightness on press. The chamfer is clipped on an inner layer, never on the link itself, so the 2px `--accent` focus outline (offset 3px) is never cut. "Explorar" scrolls through Lenis to the composed Act 01.

### Ghost Button
Ink at 60% with a light blur and hairline border, Ash `.label`, 40px tall, a 14px Lucide icon, and an "Esc" key hint on desktop. Used for "Todas as edições".

### Navbar
Fixed, 64px / 76px tall over an ink-to-transparent gradient. Left: the logo symbol beside the Anton wordmark (scrolls to the top). Center: a glowing accent dot with the serial or count, sliding vertically on change. Right: the chamfer button. Bottom: the night's progress, a hairline whose traveled part fills in `--accent` with scroll.

### Bottle
A 1:3 frame with the edition's product photo, `object-contain`, `width`/`height` set so the box is reserved before the photo arrives (no layout shift). Photos are transparent WebP in two widths, `/produtos/<slug>.webp` (600 by 1800, bottle 1760px tall) and `<slug>-300.webp`, chosen by `srcset` and a per-context `sizes` (`BOTTLE_SIZES`: chip, orbit, stage, sheet, lineup); `scripts/normalize-bottles.py` exports both from the PNG originals in `assets/produtos-originais/`. Loading is `priority` (hero orbit and focus, `fetchpriority=high`), `eager` (edition bar) or `lazy` (acts and sheet); after load the six stage photos are warmed while the network is idle. The photo fades in over 0.5s unless it is already decoded; if it fails, the SVG placeholder takes over. Always cast with a bottle drop-shadow; dark-bodied photos add the static rim light. No overlays are drawn on the object.

### Brand Logo
The official mark as a CSS mask over `currentColor`: `symbol` (561:539) or `full` (561:870), sized by height. The navbar carries the symbol in Bone; the manifesto card shows it 80px tall over a `--glow` halo, tilting on hover; the footer carries the full logo small in Ash at 70%.

## Do's and Don'ts

### Do:
- **Do** route every edition color through `--accent`, and fading light through `--glow` inside a `.glow-shift` subtree.
- **Do** keep the overview neutral: `--accent` at Bone and the six-bottle lineup wherever editions appear.
- **Do** dim non-active editions once one is chosen.
- **Do** keep interface surfaces square; use lines, dots and frames for indicators.
- **Do** let bottles cross Anton type in layers, with an outline copy above the bottle when the crossing should read.
- **Do** drive scroll scenes from one progress value and motion values, promote every scroll-driven layer, and give every moving part a reduced-motion state.
- **Do** keep atmospheric color low enough that the ground still reads black.
- **Do** let strips bleed past both viewport edges, relying on the root's `overflow-x: clip`.
- **Do** keep the acts stage clipped on the sides and bottom (`clip-path: inset(-200svh 0 0 0)`), open only at the top where the bottle descends from the hero.

### Don't:
- **Don't** draw bands, tabs or stickers on the bottle, or bring back tab-cut swatches and stub-cut corners.
- **Don't** add border-radius to interface surfaces.
- **Don't** put shadows on cards, buttons or the navbar; shadows belong to bottles and strips.
- **Don't** feature a single edition at full color in the overview, or two editions at full color in focus.
- **Don't** hard-code an edition hex in a component; use `--accent`.
- **Don't** use mono for words, sentences, headings or labels.
- **Don't** call the product a can or an "energético"; the object is always a 1L bottle.
- **Don't** animate layout properties, set React state per frame, or transition an inherited variable on the page root.
- **Don't** add GSAP or Three.js; motion is Framer Motion and Lenis, rendering is Canvas 2D, SVG and CSS.
- **Don't** put `backdrop-filter` on repeated or near-opaque surfaces over the animated sky; one deliberate blur (the Act 02 panel, the ghost button) is the budget.
- **Don't** ship PNG product photos or `<link rel="preload">` the bottles: measured on Slow 4G, image preloads competed with the JS and delayed first paint.
