# Referências Visuais

- `briefing/ref-1.jpg` (Cacti Hero): Composição com as 6 garrafas flutuando inclinadas ao redor da tipografia gigante em caixa alta. No scroll, aplicar parallax em camadas (cada garrafa sobe e rotaciona levemente em velocidades diferentes).
- `briefing/ref-2.jpg` (Damn Good Brands): Atmosfera dark (#050505), tipografia ultra-pesada ocupando o centro da tela, elementos sobrepondo parcialmente as letras e microtextos técnicos nos 4 cantos da tela.
- `briefing/ref-3.jpg` (Cacti Flavors): Transição de palco por sabor: fundo com brilho atmosférico da cor do sabor ativo, numeração técnica (#001, #002...), especificações alinhadas à esquerda e elementos secundários desfocados ao fundo para dar profundidade.
- `briefing/ref-4.jpg` (Monster Cards): Cards escuros verticais com textura sutil e uma barra fina de destaque colorido na base de cada item correspondente à cor do sabor (usar no seletor de sabores e nos cards de especificações).
- `briefing/ref-5.jpg` (Monster Showcase): Contraste das latas isoladas sobre preto absoluto, título display condensado combinando branco + cor neon de destaque e botões com corte geométrico/chanfrado nas laterais.

- `https://nextgennow.canopyplanet.org/` (Scrollytelling e continuidade entre seções):
  - Usar como referência de ritmo e conexão contínua no scroll (Lenis + Framer Motion `useScroll`/`useTransform`), sem cortes secos entre seções.
  - Aplicar revelação progressiva ligada ao scroll no manifesto da marca (palavras ganhando opacidade/contraste conforme a rolagem desce).
  - Na seção travada (sticky) de 3 atos, manter o palco fixo enquanto o conteúdo e os indicadores numéricos (01, 02, 03) transicionam em sequência fluida.
  - Incluir um indicador sutil de progresso de capítulos na navegação e manter vídeos/loops escuros atmosféricos em segundo plano com baixa opacidade onde fizer sentido.