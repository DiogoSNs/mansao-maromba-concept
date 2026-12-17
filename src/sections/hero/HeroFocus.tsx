import { useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { LayoutGrid } from 'lucide-react'
import { BOTTLE_SIZES } from '../../components/bottle/bottle-sizes'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { WristbandStrip } from '../../components/ui/WristbandStrip'
import { serial, serialOfTotal, type Edition } from '../../data/flavors'
import { EASE_IN, EASE_OUT, SPRING_TRAVEL } from '../../lib/motion'

interface HeroFocusProps {
  edition: Edition
  onBack: () => void
}

/** Troca de sabor: o novo entra do lado para onde a lista andou; o antigo sai pelo outro. */
const swap: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: `${dir * 28}%`, rotate: dir * 9, scale: 0.92 }),
  center: { opacity: 1, x: 0, rotate: 0, scale: 1, transition: SPRING_TRAVEL },
  exit: (dir: number) => ({
    opacity: 0,
    x: `${dir * -28}%`,
    rotate: dir * -9,
    scale: 0.92,
    transition: { duration: 0.32, ease: EASE_IN },
  }),
}

const titleSwap: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: `${dir * 6}%` }),
  center: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE_OUT, delay: 0.06 } },
  exit: (dir: number) => ({ opacity: 0, x: `${dir * -6}%`, transition: { duration: 0.25, ease: EASE_IN } }),
}

const fade: Variants = {
  enter: { opacity: 0, y: 8 },
  center: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT, delay: 0.12 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
}

/** Modo destaque: uma garrafa no centro, a pulseira da cor dela e o contador. */
export function HeroFocus({ edition, onBack }: HeroFocusProps) {
  // Direção da troca, derivada durante o render (padrão de estado derivado do React).
  const [prev, setPrev] = useState(edition)
  const [dir, setDir] = useState(1)
  if (prev.id !== edition.id) {
    setDir(edition.number > prev.number ? 1 : -1)
    setPrev(edition)
  }

  const print = `Mansão Maromba • Nº ${serial(edition)} • ${edition.name} • ${edition.spec} • A noite é nossa •`

  return (
    // Sem entrada própria (a garrafa chega pela viagem compartilhada); na saída o palco
    // inteiro some rápido, com o acento congelado na edição que está saindo.
    <motion.div
      data-hero-focus
      className="absolute inset-0"
      style={{ '--accent': edition.accent } as CSSProperties}
      exit={{ opacity: 0, transition: { duration: 0.22, ease: EASE_IN } }}
    >
      {/* Título gigante: troca com a garrafa, na mesma direção */}
      <div className="pointer-events-none absolute inset-x-0 top-[34%] z-0 -translate-y-1/2 px-3 wide:top-1/2">
        <AnimatePresence custom={dir} initial mode="popLayout">
          <motion.div key={edition.id} custom={dir} variants={titleSwap} initial="enter" animate="center" exit="exit">
            <FocusTitle edition={edition} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* A pulseira entra varrendo o palco por trás da garrafa */}
      <WristbandStrip
        text={print}
        drift={0.6}
        className="top-[62%] z-10 transition-[background-color] duration-700 wide:top-[57%]"
        printClassName="py-3.5 text-[0.8125rem] font-bold sm:py-4 sm:text-base md:py-5 md:text-xl"
        initial={{ x: '-120vw' }}
        animate={{ x: 0, transition: { duration: 0.9, ease: EASE_OUT, delay: 0.2 } }}
        exit={{ x: '120vw', transition: { duration: 0.45, ease: EASE_IN } }}
      />

      {/* Garrafa: chega da órbita pela viagem compartilhada (layoutId); entre sabores, troca lateral */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center pt-[14%] wide:pt-0">
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={edition.id}
            layoutId={`bottle-${edition.id}`}
            layoutCrossfade={false}
            custom={dir}
            variants={swap}
            initial="enter"
            animate="center"
            exit="exit"
            transition={SPRING_TRAVEL}
            className="absolute h-[56%] wide:h-[88%]"
          >
            <BottleVisual
              edition={edition}
              load="priority"
              sizes={BOTTLE_SIZES.stage}
              className="h-full drop-shadow-[0_40px_48px_rgb(0_0_0/0.8)]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Cantos */}
      <div className="absolute top-4 left-4 z-30 wide:top-8 wide:left-10">
        <AnimatePresence mode="popLayout" initial>
          <motion.div key={edition.id} variants={fade} initial="enter" animate="center" exit="exit">
            <p className="data text-sm font-bold text-fg wide:text-base">{serialOfTotal(edition)}</p>
            <p className="label mt-1 hidden text-muted wide:block">{edition.name}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        variants={fade}
        initial="enter"
        animate="center"
        exit="exit"
        className="data absolute top-8 right-10 z-30 hidden text-right text-xs leading-relaxed text-muted wide:block"
      >
        <p className="text-fg">{edition.spec}</p>
        <p className="mt-1">+18</p>
      </motion.div>

      <div className="absolute inset-x-4 bottom-3 z-30 wide:inset-x-auto wide:bottom-8 wide:left-10 wide:max-w-[20rem]">
        <AnimatePresence mode="popLayout" initial>
          <motion.p
            key={edition.id}
            variants={fade}
            initial="enter"
            animate="center"
            exit="exit"
            className="text-base leading-snug font-medium text-fg md:text-xl"
          >
            {edition.tagline}
          </motion.p>
        </AnimatePresence>
        <p className="mt-1.5 text-sm text-muted">A estética da madrugada em cada edição.</p>
      </div>

      <motion.button
        type="button"
        onClick={onBack}
        aria-label="Voltar à visão geral com todas as edições"
        variants={fade}
        initial="enter"
        animate="center"
        exit="exit"
        className="label group absolute top-3 right-4 z-30 inline-flex h-10 cursor-pointer items-center gap-2 border border-line bg-ink/60 px-3 text-muted backdrop-blur-sm transition-colors hover:border-fg/30 hover:text-fg wide:top-auto wide:right-10 wide:bottom-8"
      >
        <LayoutGrid className="size-3.5 transition-colors group-hover:text-(--accent)" strokeWidth={2} aria-hidden="true" />
        <span className="hidden sm:inline">Todas as edições</span>
        <span className="sm:hidden">Todas</span>
        <kbd className="data ml-1 hidden border border-line px-1.5 text-[0.625rem] text-muted wide:inline">Esc</kbd>
      </motion.button>
    </motion.div>
  )
}

function FocusTitle({ edition }: { edition: Edition }) {
  const [line1, line2] = edition.displayLines
  // O cedilha do Anton desce ~0.5em abaixo da linha de base: uma linha de cima com Ç
  // ganha respiro próprio (e o título encolhe um pouco para caber na mesma altura).
  const cedilla = /ç/i.test(line1)
  const chars = Math.max(line1.length, line2.length, cedilla ? 6 : 0)

  return (
    <h1
      className="text-center font-display leading-[0.96] tracking-[-0.005em] uppercase"
      style={
        {
          '--chars': chars,
          fontSize: 'min(15rem, calc(94vw / (var(--chars) * 0.56)), 30svh)',
          '--accent': edition.accent,
        } as CSSProperties
      }
    >
      <span className="sr-only">{edition.name}</span>
      <span aria-hidden="true" className="block" style={cedilla ? { paddingBottom: '0.42em' } : undefined}>
        {line1}
      </span>
      <span aria-hidden="true" className="block text-(--accent)">
        {line2}
      </span>
    </h1>
  )
}
