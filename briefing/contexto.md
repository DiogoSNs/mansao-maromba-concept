# Briefing — Mansão Maromba (Concept Redesign)

## Identidade e Conceito
- **Projeto:** Mansão Maromba — conceito não oficial de redesign (sem vínculo com a marca).
- **O que mostra:** Linha de Combos de 1L (6 edições), sempre tratados como edições e sabores.
- **Público:** Jovem, cultura fitness, resenha e rolê noturno no Brasil.
- **Sensação (3 palavras):** Radical, noturna, cinematográfica.
- **O que NÃO pode parecer:** Portal corporativo, template genérico de IA, e-commerce com carrinho ou site fofo.
- **Ação principal:** Explorar os sabores e sentir a atmosfera da marca.
- **Regras obrigatórias:** Incluir aviso "+18 — Beba com moderação" e rótulo "Conceito não oficial" no rodapé. Nunca chamar os produtos de "energético".

## Sabores e Paleta de Destaques
- **Fundo principal:** `#050505`
- **Superfícies (cards/dark glass):** `#0F0F11` (borda `rgba(255,255,255,0.08)`)
- **Texto principal:** `#F5F5F7` | **Secundário:** `#A1A1AA`
- **Edições (6 Combos de 1L):**
  1. **Whisky + Combo** — Acento `#F5B82E` | Tagline: "O clássico absoluto da madrugada." | Spec: `1L // EDIÇÃO ORIGINAL`
  2. **Whisky Double Darkness** — Acento `#A855F7` | Tagline: "Mais encorpado, intenso e feito pra noite." | Spec: `1L // EXTRA INTENSO`
  3. **Whisky Colors Berry** — Acento `#FF2A5F` | Tagline: "Frutas vermelhas intensas em edição limitada." | Spec: `1L // EDIÇÃO LIMITADA`
  4. **Whisky Maçã Verde** — Acento `#39FF14` | Tagline: "Ácido, gelado no limite e direto ao ponto." | Spec: `1L // CÍTRICO GELADO`
  5. **Whisky Tigrinho** — Acento `#FF6B00` | Tagline: "Manga com maracujá no ritmo do rolê." | Spec: `1L // MANGA & MARACUJÁ`
  6. **Gray Mago Loko** — Acento `#38BDF8` | Tagline: "Edição especial com estética fora do padrão." | Spec: `1L // SPECIAL DROP`

## Tipografia (Google Fonts)
- **Títulos display (caixa alta):** `Anton`
- **Corpo de texto:** `Inter`
- **Tags e dados técnicos:** `JetBrains Mono`

## Textos Reais (Sem Lorem Ipsum)
- **Hero:** Título gigante com o nome do sabor ativo; subtítulo curto: "A estética da madrugada em cada edição."
- **Faixas Marquee:**
  - Linha 1: `MANSÃO MAROMBA • EM PLENO 2026 • O SHAPE FALA • A NOITE É NOSSA •`
  - Linha 2: `WHISKY + COMBO • WHISKY DOUBLE DARKNESS • WHISKY COLORS BERRY • WHISKY MAÇÃ VERDE • WHISKY TIGRINHO • GRAY MAGO LOKO •`
- **3 Atos (Seção Travada):**
  - `01 // A CULTURA` — Do treino pesado à resenha que virou movimento nacional.
  - `02 // A ATMOSFERA` — Som alto, luz baixa e identidade que não pede licença.
  - `03 // O RITUAL` — Garrafa suando gelo, sabor marcante e presença na mesa.

## Estrutura de Seções (em ordem)
1. Navbar minimalista fixa (logo tipográfico + indicador do sabor ativo + CTA "EXPLORAR")
2. Hero / Palco Principal com seletor interativo das 6 edições
3. Faixas duplas de tipografia cinética (marquee)
4. Seção travada (sticky) em 3 atos narrativos
5. Bento Grid de atmosfera/especificações com 4 cards
6. Rodapé editorial com tipografia gigante cortada na borda inferior + aviso +18

## Restrições Técnicas
- **Stack:** React + Vite + Tailwind CSS.
- **Animação:** Exclusivamente Framer Motion + Lenis (não instalar GSAP).
- **Assets iniciais:** Criar render estilizado da garrafa de 1L em SVG/CSS modularizado para facilitar a troca futura por PNGs transparentes em `public/produtos/`.
- **Performance:** Alvo 60fps, mobile-first, respeitar `prefers-reduced-motion`, animar apenas `transform` e `opacity` (não animar `filter` ou `blur` pesados).
- **Layout:** Usar `overflow-x: clip` no container raiz (nunca `overflow-x: hidden`, para não quebrar o `position: sticky`).