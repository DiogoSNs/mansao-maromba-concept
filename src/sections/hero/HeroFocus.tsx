import { useState, type CSSProperties, type PointerEvent, type RefObject } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BOTTLE_SIZES } from '../../components/bottle/bottle-sizes'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { editionChips, serial, type Edition } from '../../data/flavors'
import { EASE_IN, EASE_OUT, SPRING_TRAVEL } from '../../lib/motion'
import { useIsDesktop } from '../../lib/use-media-query'
import { SPEC_DRAWER_ID } from './SpecDrawer'

interface HeroFocusProps {
  edition: Edition
  onBack: () => void
  /** Ficha técnica (drawer) aberta: o texto recua e a garrafa vai para o centro-esquerda. */
  specOpen: boolean
  onOpenSpec: () => void
  onCloseSpec: () => void
  /** Botão VER FICHA TÉCNICA: recebe o foco de volta quando o drawer fecha. */
  specTriggerRef: RefObject<HTMLButtonElement | null>
}

/** Mesma curva do resto da página (EASE_OUT), para as transições CSS do recuo. */
const CSS_EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Inclinação de repouso da garrafa em destaque (graus): editorial no desktop, leve no celular. */
const TILT_DESKTOP = 10
const TILT_MOBILE = 6

/** Mesma física do tilt da ficha (SpotlightCard + SheetBottle no Bento). */
const SPRING_TILT = { stiffness: 120, damping: 20 }

/** Troca de garrafa entre edições: a nova entra do lado para onde a lista andou, já na inclinação de repouso. */
const swap: Variants = {
  enter: ({ dir, tilt }: SwapCustom) => ({ opacity: 0, x: `${dir * 26}%`, rotate: tilt + dir * 9, scale: 0.92 }),
  center: ({ tilt }: SwapCustom) => ({ opacity: 1, x: 0, rotate: tilt, scale: 1, transition: SPRING_TRAVEL }),
  exit: ({ dir, tilt }: SwapCustom) => ({
    opacity: 0,
    x: `${dir * -26}%`,
    rotate: tilt - dir * 9,
    scale: 0.92,
    transition: { duration: 0.3, ease: EASE_IN },
  }),
}

interface SwapCustom {
  dir: number
  tilt: number
}

/** Bloco de texto: desliza pouco na direção da troca, com as linhas chegando em sequência curta. */
const copy: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { staggerChildren: 0.045, delayChildren: 0.04 } },
  exit: { opacity: 0, transition: { duration: 0.18, ease: EASE_IN } },
}

const line: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 22 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
}

const appear: Variants = {
  enter: { opacity: 0, y: 10 },
  center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT, delay: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.18, ease: EASE_IN } },
}

/**
 * Modo destaque, layout editorial assimétrico: texto à esquerda, garrafa inclinada à direita
 * e o planeta do HeroCosmos respirando entre os dois (nenhum scrim por cima dele).
 */
export function HeroFocus({ edition, onBack, specOpen, onOpenSpec, onCloseSpec, specTriggerRef }: HeroFocusProps) {
  const desktop = useIsDesktop()
  const reduce = useReducedMotion()
  const tilt = desktop ? TILT_DESKTOP : TILT_MOBILE

  // Direção da troca, derivada durante o render (padrão de estado derivado do React).
  const [prev, setPrev] = useState(edition)
  const [dir, setDir] = useState(1)
  if (prev.id !== edition.id) {
    setDir(edition.number > prev.number ? 1 : -1)
    setPrev(edition)
  }

  // Ponteiro normalizado (-1 a 1) dentro do palco, suavizado por mola; volta a 0 ao sair.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const nx = useSpring(rawX, SPRING_TILT)
  const ny = useSpring(rawY, SPRING_TILT)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set(((e.clientX - r.left) / r.width) * 2 - 1)
    rawY.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const onLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const chips = editionChips(edition)

  // Com a ficha aberta no desktop, a coluna da garrafa inteira desliza para o centro-esquerda
  // (CSS transform num wrapper comum: o layoutId mede a posição real e a volta à órbita não salta).
  const shiftBottle = specOpen && desktop

  return (
    // Sem entrada própria (a garrafa chega pela viagem compartilhada); na saída o palco
    // inteiro some rápido, com o acento congelado na edição que está saindo.
    <motion.div
      data-hero-focus
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="absolute inset-0"
      style={{ '--accent': edition.accent } as CSSProperties}
      exit={{ opacity: 0, transition: { duration: 0.22, ease: EASE_IN } }}
    >
      {/* Clique no vazio do palco fecha a ficha (fica dentro do palco: o tilt da garrafa segue o mouse) */}
      {specOpen && <div aria-hidden="true" onClick={onCloseSpec} className="absolute inset-0 z-20" />}

      <div className="mx-auto flex h-full w-full max-w-[112rem] flex-col px-4 pt-3 pb-1 sm:px-6 md:px-10 wide:grid wide:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] wide:gap-8 wide:py-0">
        {/* Garrafa: no celular vem primeiro (topo), no desktop ocupa a coluna da direita */}
        <div className="pointer-events-none relative min-h-0 flex-1 wide:order-2 wide:h-full">
          <div
            className="absolute inset-0"
            style={{
              transform: shiftBottle ? 'translate3d(-100%, 1%, 0) rotate(-4deg) scale(0.95)' : 'none',
              transition: `transform 0.8s ${CSS_EASE_OUT}`,
            }}
          >
            <AnimatePresence custom={{ dir, tilt } satisfies SwapCustom} initial={false}>
              {/* Viagem e troca (layoutId + variants) neste container; o tilt do mouse fica no filho */}
              <motion.div
                key={edition.id}
                layoutId={`bottle-${edition.id}`}
                layoutCrossfade={false}
                custom={{ dir, tilt } satisfies SwapCustom}
                variants={swap}
                initial="enter"
                animate="center"
                exit="exit"
                transition={SPRING_TRAVEL}
                className="absolute inset-x-0 top-[2%] mx-auto h-[96%] w-fit wide:top-[7%] wide:h-[86%]"
              >
                <FocusBottle edition={edition} nx={nx} ny={ny} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Coluna de texto: nada passa por cima dela. Com a ficha aberta, recua e sai da frente. */}
        <div
          inert={specOpen}
          aria-hidden={specOpen || undefined}
          className={`relative z-10 flex shrink-0 flex-col justify-center pt-3 @container wide:order-1 wide:pt-0 wide:pb-4 ${specOpen ? 'pointer-events-none' : ''}`}
          style={{
            opacity: specOpen ? 0 : 1,
            transform: specOpen ? 'translate3d(-2.5rem, 0, 0)' : 'none',
            transition: `opacity ${specOpen ? 0.35 : 0.55}s ${CSS_EASE_OUT}, transform 0.7s ${CSS_EASE_OUT}`,
          }}
        >
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={edition.id}
              variants={copy}
              initial="enter"
              animate="center"
              exit="exit"
              custom={dir}
              className="w-full"
            >
              <motion.p variants={line} custom={dir} className="data flex items-center gap-2.5 text-[0.6875rem] font-bold text-fg sm:text-xs wide:text-sm">
                <span className="truncate">
                  Nº {serial(edition)} <span className="text-muted">/</span> {edition.name}
                </span>
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-(--accent) shadow-[0_0_8px_var(--accent)] wide:size-2"
                />
              </motion.p>
              <motion.p variants={line} custom={dir} className="data mt-1 text-[0.625rem] text-muted sm:text-[0.6875rem] wide:mt-1.5 wide:text-xs">
                {edition.spec}
              </motion.p>

              <motion.div variants={line} custom={dir} className="mt-2.5 wide:mt-[clamp(0.75rem,2.4svh,1.75rem)]">
                <FocusTitle edition={edition} />
              </motion.div>

              <motion.p
                variants={line}
                custom={dir}
                className="mt-2 max-w-[34ch] text-[0.9375rem] leading-snug font-medium text-fg sm:text-base wide:mt-[clamp(0.75rem,2.6svh,1.75rem)] wide:text-[clamp(1rem,1.35vw,1.375rem)]"
              >
                {edition.tagline}
              </motion.p>
              <motion.p
                variants={line}
                custom={dir}
                className="mt-1 hidden max-w-[44ch] text-sm leading-relaxed text-muted [@media(min-height:56rem)]:block wide:text-[0.9375rem] wide:[@media(min-height:44rem)]:block"
              >
                Cocktail alcoólico gaseificado de 1L. Servir trincando.
              </motion.p>

              <motion.ul
                variants={line}
                custom={dir}
                aria-label="Atributos da edição"
                className="mt-3 hidden flex-wrap gap-1.5 [@media(min-height:47rem)]:flex wide:mt-[clamp(0.75rem,2.2svh,1.5rem)] wide:gap-2 wide:[@media(min-height:40rem)]:flex"
              >
                {chips.map((chip) => (
                  <li key={chip} className="data border border-fg/15 bg-ink/40 px-2 py-1 text-[0.625rem] text-fg/80 wide:px-2.5 wide:text-[0.6875rem]">
                    {chip}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </AnimatePresence>

          {/* Botões fixos (não trocam com a edição); deslizam se a altura do texto mudar */}
          <motion.div
            layout="position"
            transition={SPRING_TRAVEL}
            variants={appear}
            initial="enter"
            animate="center"
            className="mt-3.5 flex gap-2 wide:mt-[clamp(1rem,3.2svh,2.25rem)] wide:gap-3"
          >
            <button
              ref={specTriggerRef}
              type="button"
              onClick={onOpenSpec}
              aria-expanded={specOpen}
              aria-controls={specOpen ? SPEC_DRAWER_ID : undefined}
              className="label group inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 border border-(--accent)/70 bg-[color-mix(in_oklab,var(--accent)_14%,rgb(5_5_5/0.7))] px-3 text-fg shadow-[0_0_18px_-6px_var(--accent)] transition-[border-color,background-color] duration-300 hover:border-(--accent) hover:bg-[color-mix(in_oklab,var(--accent)_24%,rgb(5_5_5/0.7))] sm:flex-none sm:px-5 wide:h-12"
            >
              <span className="sm:hidden">Ficha técnica</span>
              <span className="hidden sm:inline">Ver ficha técnica</span>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onBack}
              aria-label="Voltar à visão geral com todas as edições"
              className="label group inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2.5 border border-fg/15 bg-ink/55 px-3 text-fg/85 transition-colors duration-300 hover:border-fg/35 hover:text-fg sm:flex-none sm:px-5 wide:h-12"
            >
              <span className="sm:hidden">Todas</span>
              <span className="hidden sm:inline">Todas as edições</span>
              <kbd className="data hidden border border-fg/20 px-1.5 py-px text-[0.625rem] text-muted wide:inline">Esc</kbd>
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

interface FocusBottleProps {
  edition: Edition
  nx: MotionValue<number>
  ny: MotionValue<number>
}

/**
 * Tilt do ponteiro somado à inclinação de repouso do container pai (mesmo mapeamento da ficha
 * no Bento: rotate ±4°, deslocamento ±10–14px). Separado do layoutId para não brigar com a viagem.
 */
function FocusBottle({ edition, nx, ny }: FocusBottleProps) {
  const rotate = useTransform(nx, (v) => v * 4)
  const x = useTransform(nx, (v) => v * 14)
  const y = useTransform(ny, (v) => v * 10)

  // Rim-light fino colado à silhueta (drop-shadow curto, nunca box-shadow) + sombra de contato.
  // Pretas (001/002) ganham contorno um pouco mais firme para recortar do céu.
  const rim = edition.darkBody ? 62 : 48
  const aura = edition.darkBody ? 30 : 22
  const filter = [
    `drop-shadow(0 0 1.5px color-mix(in srgb, ${edition.accent} ${rim}%, transparent))`,
    `drop-shadow(0 0 10px color-mix(in srgb, ${edition.accent} ${aura}%, transparent))`,
    'drop-shadow(0 34px 38px rgb(0 0 0 / 0.78))',
  ].join(' ')

  return (
    <motion.div style={{ rotate, x, y }} className="h-full will-change-transform">
      <div className="bob h-full" style={{ '--bob-d': '6.5s' } as CSSProperties}>
        <BottleVisual edition={edition} load="priority" sizes={BOTTLE_SIZES.stage} className="h-full" style={{ filter }} />
      </div>
    </motion.div>
  )
}

function FocusTitle({ edition }: { edition: Edition }) {
  const [line1, line2] = edition.displayLines
  // O cedilha do Anton desce ~0.5em abaixo da linha de base: a linha de cima com Ç ganha respiro.
  const cedilla = /ç/i.test(line1)

  return (
    <h1
      className="font-display leading-[0.9] tracking-[-0.005em] uppercase [--title-h:8svh] wide:[--title-h:17svh]"
      style={{
        // Tamanho único para as seis edições (calibrado na linha mais longa, 8 letras):
        // limitado pela largura da coluna (cqw) e pela altura da tela (svh).
        fontSize: 'min(12rem, calc(100cqw / 4.7), var(--title-h))',
      }}
    >
      <span className="sr-only">{edition.name}</span>
      {[line1, line2].map((text, i) => {
        // Linha de cima com Ç: a caixa desce até o fim da cedilha e mantém o respiro antigo (0.36em).
        const metrics = (i === 0 && cedilla ? { '--pad-b': '0.48em', marginBottom: '-0.12em' } : {}) as CSSProperties
        return (
          <span key={i} aria-hidden="true" className="relative block">
            {/* Branco iluminado por linha (index.css) + reflexo de passagem, uma vez a cada edição */}
            <span className="hero-display-line" style={metrics}>
              {text}
            </span>
            <span className="hero-display-sheen" style={{ ...metrics, '--sheen-delay': `${0.28 + i * 0.12}s` } as CSSProperties}>
              {text}
            </span>
          </span>
        )
      })}
    </h1>
  )
}
