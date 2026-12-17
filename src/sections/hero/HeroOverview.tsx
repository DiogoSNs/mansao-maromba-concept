import { useId, type CSSProperties, type ReactNode } from 'react'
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
              {/* Branco iluminado por linha (index.css): gradiente + drop-shadow, nunca text-shadow */}
              <span className="hero-display-line">{line}</span>
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 hidden max-w-[19rem] text-center sm:block text-[0.9375rem] leading-snug text-fg/90 wide:absolute wide:bottom-8 wide:left-10 wide:mt-0 wide:text-left wide:text-base wide:max-w-[24rem]"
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

  // Aura individual via drop-shadow estático colado à silhueta (nunca box-shadow).
  // Pretas (001/002): rim-light discreto e justo; Maçã Verde (004): reduzida por alta luminância do neon.
  const auraRadius = edition.darkBody ? '6px' : edition.id === '04' ? '7px' : '8px'
  const auraOpacity = edition.darkBody ? '20%' : edition.id === '04' ? '14%' : '20%'
  const bottleFilter = `drop-shadow(0 0 ${auraRadius} color-mix(in srgb, ${edition.accent} ${auraOpacity}, transparent)) drop-shadow(0 22px 26px rgb(0 0 0 / 0.82))`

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
            <BottleArcs edition={edition} mirror={slot.r < 0}>
              <BottleVisual
                edition={edition}
                decorative
                load="priority"
                sizes={BOTTLE_SIZES.orbit}
                className="h-full"
                style={{ filter: bottleFilter }}
              />
            </BottleArcs>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/**
 * Pequenos rastros/arcos curvos luminosos ao redor da garrafa:
 * múltiplos <path> finos sobrepostos com gradiente linear e opacidades graduais
 * (sem feGaussianBlur para segurar 60fps no celular).
 */
function BottleArcs({ edition, mirror, children }: { edition: Edition; mirror: boolean; children: ReactNode }) {
  const uid = useId().replace(/:/g, '')
  const backGradId = `arc-b-${uid}`
  const frontGradId = `arc-f-${uid}`
  const flip = mirror ? '-scale-x-100' : ''

  return (
    <div className="relative h-full">
      {/* Trilha traseira suave (z-0, atrás do corpo da garrafa) */}
      <svg
        viewBox="0 0 260 110"
        aria-hidden="true"
        className={`pointer-events-none absolute top-[54%] left-1/2 z-0 w-[235%] -translate-x-1/2 -translate-y-1/2 -rotate-[16deg] overflow-visible ${flip}`}
      >
        <defs>
          <linearGradient id={backGradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={edition.accent} stopOpacity="0" />
            <stop offset="28%" stopColor={edition.accent} stopOpacity="0.45" />
            <stop offset="56%" stopColor="#f5f5f7" stopOpacity="0.55" />
            <stop offset="82%" stopColor={edition.accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={edition.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M16 58 A114 29 0 0 1 244 54"
          fill="none"
          stroke={`url(#${backGradId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.14"
        />
        <path
          d="M20 58 A110 28 0 0 1 240 54"
          fill="none"
          stroke={`url(#${backGradId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M26 57 A104 27 0 0 1 234 54"
          fill="none"
          stroke={`url(#${backGradId})`}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>

      <div className="relative z-[1] h-full">{children}</div>

      {/* Trilha frontal curva e translúcida (z-2, cruza suavemente a frente da garrafa) */}
      <svg
        viewBox="0 0 260 110"
        aria-hidden="true"
        className={`pointer-events-none absolute top-[56%] left-1/2 z-[2] w-[235%] -translate-x-1/2 -translate-y-1/2 -rotate-[16deg] overflow-visible ${flip}`}
      >
        <defs>
          <linearGradient id={frontGradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={edition.accent} stopOpacity="0" />
            <stop offset="20%" stopColor={edition.accent} stopOpacity="0.2" />
            <stop offset="55%" stopColor={edition.accent} stopOpacity="0.88" />
            <stop offset="76%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="92%" stopColor={edition.accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={edition.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M26 57 A104 27 0 0 0 236 55"
          fill="none"
          stroke={`url(#${frontGradId})`}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.14"
        />
        <path
          d="M32 58 A98 26 0 0 0 232 55"
          fill="none"
          stroke={`url(#${frontGradId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.34"
        />
        <path
          d="M42 60 A90 24 0 0 0 228 55"
          fill="none"
          stroke={`url(#${frontGradId})`}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.82"
        />
      </svg>
    </div>
  )
}
