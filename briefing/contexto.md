# Briefing — Mansão Maromba (Concept Redesign)

## Identidade e Conceito
- **Projeto:** Mansão Maromba — conceito não oficial de redesign (sem vínculo com a marca).
- **O que mostra:** Linha de bebidas prontas em lata (vários sabores).
- **Público:** Jovem, cultura fitness, resenha e rolê noturno no Brasil.
- **Sensação (3 palavras):** Radical, noturna, cinematográfica.
- **O que NÃO pode parecer:** Portal corporativo, template genérico de IA, e-commerce com carrinho ou site fofo.
- **Ação principal:** Explorar os sabores e sentir a atmosfera da marca.
- **Regras obrigatórias:** Incluir aviso "+18 — Beba com moderação" e rótulo "Conceito não oficial" no rodapé. Nunca chamar os produtos de "energético".

## Sabores e Paleta de Destaques
- **Fundo principal:** `#050505`
- **Superfícies (cards/dark glass):** `#0F0F11` (borda `rgba(255,255,255,0.08)`)
- **Texto principal:** `#F5F5F7` | **Secundário:** `#A1A1AA`
- **Sabores (4 edições):**
  1. **Whisky Combo** — Acento `#F5B82E` (Dourado) | Tagline: "O clássico da madrugada." | Spec: `473ML // GELO E RITMO`
  2. **Vodka** — Acento `#38BDF8` (Azul Gelo) | Tagline: "Direto ao ponto, zero enrolação." | Spec: `473ML // TRINCANDO -2°C`
  3. **Tigrinho Tropical** — Acento `#39FF14` (Verde Neon) | Tagline: "Energia de rolê sem hora pra acabar." | Spec: `473ML // DROP TROPICAL`
  4. **Tigrinho Manga com Maracujá** — Acento `#FF5500` (Laranja Elétrico) | Tagline: "Cítrico, intenso e gelado no limite." | Spec: `473ML // EDIÇÃO INTENSA`

## Tipografia (Google Fonts)
- **Títulos display (caixa alta):** `Anton`
- **Corpo de texto:** `Inter`
- **Tags e dados técnicos:** `JetBrains Mono`

## Textos Reais (Sem Lorem Ipsum)
- **Hero:** Título gigante com o nome do sabor ativo; subtítulo curto: "A estética da madrugada em cada lata."
- **Faixas Marquee:**
  - Linha 1: `MANSÃO MAROMBA • EM PLENO 2026 • O SHAPE FALA • A NOITE É NOSSA •`
  - Linha 2: `WHISKY COMBO • VODKA • TIGRINHO TROPICAL • MANGA COM MARACUJÁ •`
- **3 Atos (Seção Travada):**
  - `01 // A CULTURA` — Do treino pesado à resenha que virou movimento nacional.
  - `02 // A ATMOSFERA` — Som alto, luz baixa e identidade que não pede licença.
  - `03 // O RITUAL` — Lata trincando, sabor marcante e presença na mesa.

## Estrutura de Seções (em ordem)
1. Navbar minimalista fixa (logo tipográfico + indicador do sabor ativo + CTA "EXPLORAR")
2. Hero / Palco Principal com seletor interativo dos 4 sabores
3. Faixas duplas de tipografia cinética (marquee)
4. Seção travada (sticky) em 3 atos narrativos
5. Bento Grid de atmosfera/especificações com 4 cards
6. Rodapé editorial com tipografia gigante cortada na borda inferior + aviso +18

## Restrições Técnicas
- **Stack:** React + Vite + Tailwind CSS.
- **Animação:** Exclusivamente Framer Motion + Lenis (não instalar GSAP).
- **Assets iniciais:** Criar render estilizado da lata em SVG/CSS modularizado para facilitar a troca futura por PNGs transparentes em `public/produtos/`.
- **Performance:** Alvo 60fps, mobile-first, respeitar `prefers-reduced-motion`, animar apenas `transform` e `opacity` (não animar `filter` ou `blur` pesados).
- **Layout:** Usar `overflow-x: clip` no container raiz (nunca `overflow-x: hidden`, para não quebrar o `position: sticky`).