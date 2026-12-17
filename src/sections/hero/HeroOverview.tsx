import type { CSSProperties, ReactNode } from 'react'
import { motion, useTransform, type MotionValue, type Variants } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { BOTTLE_SIZES } from '../../components/bottle/bottle-sizes'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { EDITIONS, type Edition, type EditionId } from '../../data/flavors'
import { EASE_IN, EASE_OUT, SPRING_TRAVEL } from '../../lib/motion'
import { useEdition } from '../../state/edition-context'
import { ENTRY_ORDER, ORBIT, type OrbitSlot } from './orbit-layout'

interface HeroOverviewProps {
  px: MotionValue<number>
  py: MotionValue<number>
  scroll: MotionValue<number>
  /** Edição que acabou de sair do destaque: volta pela viagem compartilhada, sem entrada própria. */
  returningId: EditionId | null
}

/** Estado inicial ("O de sempre"): MANSÃO MAROMBA com as 6 garrafas em órbita. */
export function HeroOverview({ px, py, scroll, returningId }: HeroOverviewProps) {
  const { select } = useEdition()
  const titleX = useTransform(px, (v) => v * -7)
  const titleY = useTransform(() => py.get() * -5 + scroll.get() * 60)

  return (
    <div className="absolute inset-0">
      {EDITIONS.map((edition) => (
        <OrbitBottle
          key={edition.id}
          edition={edition}
          slot={ORBIT[edition.id]}
          order={ENTRY_ORDER.indexOf(edition.id)}
          returning={returningId === edition.id}
          px={px}
          py={py}
          scroll={scroll}
          onSelect={() => select(edition.id)}
        />
      ))}

      <motion.div
        style={{ x: titleX, y: titleY }}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 will-change-transform"
      >
        <motion.h1
          exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: EASE_IN } }}
          className="text-center font-display text-[clamp(4.75rem,min(25.5vw,27.5svh),15.5rem)] wide:text-[clamp(4.75rem,min(19vw,27.5svh),15.5rem)] leading-[0.84] tracking-[-0.005em] uppercase"
        >
          {['Mansão', 'Maromba'].map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: '0.35em' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.05 + i * 0.08, ease: EASE_OUT }}
            >
              {line}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 max-w-[19rem] text-center text-[0.9375rem] leading-snug text-fg/90 wide:absolute wide:bottom-8 wide:left-10 wide:mt-0 wide:text-left wide:text-base wide:max-w-[24rem]"
        >
          A estética da madrugada em cada edição.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="pointer-events-none absolute inset-0 z-30 hidden wide:block"
      >
        <dl className="absolute top-8 left-10 text-muted">
          <dt className="sr-only">Linha</dt>
          <dd className="data text-xs text-fg">06 edições</dd>
          <dd className="label mt-1">Combo de 1L</dd>
        </dl>
        <dl className="absolute top-8 right-10 text-right text-muted">
          <dt className="sr-only">Classificação</dt>
          <dd className="data text-xs text-fg">+18</dd>
          <dd className="label mt-1">A noite é nossa</dd>
        </dl>
        <p className="label absolute right-10 bottom-8 flex items-center gap-2 text-muted">
          Escolha uma edição
          <ArrowDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
        </p>
      </motion.div>
    </div>
  )
}

const entrance: Variants = {
  hidden: { opacity: 0, y: 70, scale: 0.86 },
  show: ({ order }: EntranceCustom) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    // Atrasos que encolhem: lê como onda, não como fila.
    transition: { ...SPRING_TRAVEL, delay: [0.18, 0.26, 0.33, 0.39, 0.44, 0.48][order] ?? 0.4 },
  }),
  // O palco abre: cada garrafa sai para o seu lado.
  exit: ({ dir }: EntranceCustom) => ({
    opacity: 0,
    scale: 0.82,
    x: dir * 70,
    transition: { duration: 0.38, ease: EASE_IN },
  }),
}

interface EntranceCustom {
  order: number
  dir: number
}

interface OrbitBottleProps {
  edition: Edition
  slot: OrbitSlot
  order: number
  returning: boolean
  px: MotionValue<number>
  py: MotionValue<number>
  scroll: MotionValue<number>
  onSelect: () => void
}

function OrbitBottle({ edition, slot, order, returning, px, py, scroll, onSelect }: OrbitBottleProps) {
  const depth = slot.layer === 'front' ? 1.2 : 0.6
  // Parallax: ponteiro + saída do hero (cada camada sobe numa velocidade).
  const x = useTransform(px, (v) => v * depth * 24)
  const y = useTransform(() => py.get() * depth * 15 - scroll.get() * depth * 260)
  const rotate = useTransform(scroll, (v) => v * depth * 10)
  const awayFromCenter = slot.desktop.x < 50 ? -1 : 1

  const vars = {
    '--x': `${slot.mobile.x}%`,
    '--y': `${slot.mobile.y}%`,
    '--h': `${slot.mobile.h}%`,
    '--xt': `${(slot.tablet ?? slot.mobile).x}%`,
    '--yt': `${(slot.tablet ?? slot.mobile).y}%`,
    '--xd': `${slot.desktop.x}%`,
    '--yd': `${slot.desktop.y}%`,
    '--hd': `${slot.desktop.h}%`,
    '--bob-d': `${5.2 + order * 0.6}s`,
    '--bob-delay': `${-order * 1.3}s`,
  } as CSSProperties

  return (
    // Atalho de mouse/toque; o controle acessível é a barra de edições.
    <motion.div
      aria-hidden="true"
      style={{ ...vars, x, y, rotate }}
      className={`absolute top-(--y) left-(--x) h-(--h) -translate-x-1/2 -translate-y-1/2 will-change-transform md:top-(--yt) md:left-(--xt) wide:top-(--yd) wide:left-(--xd) wide:h-(--hd) ${
        slot.layer === 'front' ? 'z-20' : 'z-[5]'
      }`}
    >
      <motion.div
        custom={{ order, dir: awayFromCenter } satisfies EntranceCustom}
        variants={entrance}
        initial={returning ? false : 'hidden'}
        animate="show"
        exit="exit"
        whileHover={{ scale: 1.06, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
        onClick={onSelect}
        className="h-full cursor-pointer"
      >
        <motion.div
          layoutId={`bottle-${edition.id}`}
          layoutCrossfade={false}
          transition={SPRING_TRAVEL}
          style={{ rotate: slot.r }}
          className="h-full"
        >
          <div className="bob h-full">
            <OrbitRing edition={edition}>
              <BottleVisual
                edition={edition}
                decorative
                load="priority"
                sizes={BOTTLE_SIZES.orbit}
                className="h-full drop-shadow-[0_28px_32px_rgb(0_0_0/0.75)]"
              />
            </OrbitRing>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/**
 * Anel orbital fino em volta da garrafa: metade de trás atrás do corpo, metade da frente
 * por cima. Halo tênue na cor da edição; todas as seis com o mesmo peso.
 */
function OrbitRing({ edition, children }: { edition: Edition; children: ReactNode }) {
  const ringStyle = { '--b': edition.accent } as CSSProperties
  return (
    <div className="relative h-full" style={ringStyle}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] left-1/2 aspect-square w-[300%] -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--b) 15%, transparent), transparent 70%)' }}
      />
      <Ring half="back" />
      <div className="relative z-[1] h-full">{children}</div>
      <Ring half="front" />
    </div>
  )
}

function Ring({ half }: { half: 'back' | 'front' }) {
  return (
    <svg
      viewBox="0 0 300 100"
      aria-hidden="true"
      className={`pointer-events-none absolute top-[58%] left-1/2 w-[270%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] overflow-visible ${
        half === 'back' ? 'z-0 opacity-45' : 'z-[2] opacity-80'
      }`}
    >
      <path
        d={half === 'back' ? 'M4 50 A146 34 0 0 1 296 50' : 'M4 50 A146 34 0 0 0 296 50'}
        fill="none"
        strokeWidth={half === 'back' ? 1 : 1.4}
        strokeLinecap="round"
        style={{ stroke: 'color-mix(in oklab, var(--b) 45%, #f5f5f7)', strokeDasharray: half === 'back' ? '2 5' : undefined }}
      />
    </svg>
  )
}
