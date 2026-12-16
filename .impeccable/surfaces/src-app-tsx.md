---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["index.html"]
---

# Surface: one-page (index.html → src/App.tsx)

- **Mode:** Experience. The page is the work; chrome recedes.
- **Audience:** portfolio evaluators judge craft; copy speaks to 18+ Brazilian gym/resenha/nightlife culture (see PRODUCT.md).
- **Job:** explore the six 1L editions and feel the atmosphere. Signature interaction: choosing an edition on the hero bar.
- **Proof:** only existing facts (6 editions, 1L, taglines, specs, briefing copy). No ABV, prices, or numbers.
- **Constraints:** Phase 1 is static and responsive (no Framer Motion, Lenis, or scroll-linked motion). Root `overflow-x: clip`. Mobile-first. The bottle placeholder swaps to `/produtos/<slug>.png` when the file exists.
- **Open decisions:** Phase 2 motion (bottle travel to center, strip entry, marquee movement, acts transitions, night clock, chapter progress).

## Direction contract

**THESIS:** The night's access wristband. Each edition is a wristband color, and picking one straps the bottle in. This refuses the category default of a dark stage with floating products and one neon glow, which survives only as the hero's initial "O de sempre" overview state.

**OWN-WORLD:** Matte #050505 ground with #0F0F11 surfaces and hairline borders. Full color belongs only to the active edition; every other edition is a dimmed color code. Tyvek-like wristband strips: flat accent fill, perforated dot edges, repeated JetBrains Mono print, die-cut chamfered tabs. Anton carries all display type; mono carries only serials, specs, and times. Cards carry a colored base bar like a wristband stub.

**STORY:** The visitor lands on "MANSÃO MAROMBA" orbited by six bottles. They tap an edition on the bar: the stage clears, that bottle takes the center, its wristband crosses the screen and loops the neck, and the serial reads Nº 00X / 006. They go back or switch, then scroll through the crossed wristband marquee, three fixed acts, the spec sheet bento, and the cropped footer with the +18 notice.

**FIRST VIEWPORT:** A full-height hero with the fixed navbar above. Giant Anton "MANSÃO / MAROMBA" sits centered, with six tilted bottles at two depths overlapping its letters. Data sits in the corners. The six-card edition bar spans the bottom (3×2 on phones, 6 across from md); it is the primary action and is always visible without scrolling.

**FORM:** Assigned direction "Pulseira da noite" (6th of 7 grounded candidates), fused by the user with the canon "O de sempre" as the hero's initial state. seed:0947c70a05f2a921

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
