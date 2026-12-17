import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useTransform, type Variants } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Hash, Milk, Snowflake, Sparkles, type LucideIcon } from 'lucide-react'
import { BOTTLE_SIZES } from '../components/bottle/bottle-sizes'
import { BottleVisual } from '../components/bottle/BottleVisual'
import { BrandLogo } from '../components/brand/BrandLogo'
import { SpotlightCard } from '../components/ui/SpotlightCard'
import { useSpotlight } from '../components/ui/spotlight-context'
import { EDITIONS, serial, serialOfTotal, type Edition, type EditionId } from '../data/flavors'
import { EASE_OUT, SPRING_INDICATOR, SPRING_TRAVEL } from '../lib/motion'
import { useScrollTo } from '../lib/use-scroll-to'
import { useEdition } from '../state/edition-context'
import { actScrollTarget } from './acts/act-nav'
import { ACTS } from './acts/acts-data'

/** Uma entrada por card; a ficha principal primeiro, o resto chega logo atrás. */
const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT, delay } }),
}

function Reveal({ delay, className = '', children }: { delay: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      custom={delay}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const profileOf = (edition: Edition) => edition.spec.split('//')[1]?.trim() ?? ''

/* ---------------------------------------------------------------- sorteio */

/** Esperas entre passos: rápidas no começo, cauda desacelerando até o pouso. */
const FAST_STEP_MS = 72
const SLOW_TAIL_MS = [110, 140, 180, 230, 300, 390, 480] as const
/** Luz segura no vencedor antes de abrir a ficha. */
const LAND_HOLD_MS = 500
const REDUCED_HOLD_MS = 250

const wrap = (i: number) => ((i % EDITIONS.length) + EDITIONS.length) % EDITIONS.length

/** n passos têm n-1 esperas; as últimas sete são a desaceleração (~2,2 s a 2,5 s no total). */
function stepWaits(steps: number) {
  const fast = Math.max(0, steps - 1 - SLOW_TAIL_MS.length)
  return [...Array.from({ length: fast }, (_, k) => FAST_STEP_MS + k * 2), ...SLOW_TAIL_MS]
}

type RollPhase = 'idle' | 'rolling' | 'landed'

interface Roll {
  phase: RollPhase
  /** Edição acesa no passo atual do giro (null fora do sorteio). */
  rollingIndex: number | null
  /** Vencedor do último sorteio; fica até o próximo começar. */
  landedIndex: number | null
  start: () => void
}

/**
 * Estado da roleta, local ao Bento: os passos rápidos re-renderizam só esta seção,
 * nunca o Hero, o céu ou a navbar. A abertura da ficha usa o mesmo `select` da lista.
 */
function useEditionRoll(activeId: EditionId | null, open: (id: EditionId) => void): Roll {
  const reduce = useReducedMotion()
  const [rollingIndex, setRollingIndex] = useState<number | null>(null)
  const [isRolling, setIsRolling] = useState(false)
  const [landedIndex, setLandedIndex] = useState<number | null>(null)
  const [lastRolledId, setLastRolledId] = useState<EditionId | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const busy = useRef(false)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const start = useCallback(() => {
    if (busy.current) return
    busy.current = true

    // Nunca a mesma do sorteio anterior (nem a que já está aberta).
    const pool = EDITIONS.flatMap((e, i) => (e.id === lastRolledId || e.id === activeId ? [] : [i]))
    const winner = pool[Math.floor(Math.random() * pool.length)]
    const steps = reduce ? 1 : 13 + Math.floor(Math.random() * 4)
    const sequence = Array.from({ length: steps }, (_, k) => wrap(winner - (steps - 1) + k))
    const waits = stepWaits(steps)

    setIsRolling(true)
    setLandedIndex(null)

    const land = () => {
      setLandedIndex(winner)
      timer.current = window.setTimeout(
        () => {
          const id = EDITIONS[winner].id
          open(id)
          setLastRolledId(id)
          setIsRolling(false)
          setRollingIndex(null)
          busy.current = false
        },
        reduce ? REDUCED_HOLD_MS : LAND_HOLD_MS,
      )
    }

    const step = (k: number) => {
      setRollingIndex(sequence[k])
      if (k === steps - 1) return land()
      timer.current = window.setTimeout(() => step(k + 1), waits[k])
    }
    step(0)
  }, [activeId, lastRolledId, open, reduce])

  const phase: RollPhase = !isRolling ? 'idle' : landedIndex === null ? 'rolling' : 'landed'
  return { phase, rollingIndex, landedIndex, start }
}

export function Bento() {
  const { active, activeId, select } = useEdition()
  const roll = useEditionRoll(activeId, select)
  /** Linha/garrafa acesa em sincronia com o giro. */
  const lit = roll.phase === 'idle' ? null : roll.rollingIndex

  return (
    <section id="ficha" aria-labelledby="ficha-titulo" className="relative scroll-mt-20 px-3 py-24 sm:px-4 md:px-10 md:py-32">
      <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
        <h2 id="ficha-titulo" className="font-display text-[clamp(3rem,10vw,7.5rem)] leading-[0.88] uppercase">
          Ficha da noite
        </h2>
        <p className="data hidden pb-2 text-xs text-muted sm:block">{active ? serialOfTotal(active) : '06 edições · 1L'}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-4 md:grid-rows-[minmax(18rem,auto)_minmax(18rem,auto)]">
        <Reveal delay={0} className="md:col-span-2 md:row-span-2">
          {active ? <EditionSheet edition={active} /> : <LineupSheet lit={lit} />}
        </Reveal>
        <Reveal delay={0.08} className="md:col-span-2">
          <SelectorCard lit={lit} />
        </Reveal>
        <Reveal delay={0.14}>
          <PickerCard roll={roll} />
        </Reveal>
        <Reveal delay={0.18}>
          <TimelineCard />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- ficha */

function EditionSheet({ edition }: { edition: Edition }) {
  return (
    <SpotlightCard accent={edition.accent} className="glow-shift h-full min-h-[30rem] p-5 md:p-9">
      <div className="grid h-full grid-cols-[minmax(0,1fr)_auto] gap-x-4 md:gap-x-8">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="data border border-(--accent)/40 px-2 py-1 text-[0.6875rem] text-(--accent)">{serialOfTotal(edition)}</span>
            <span className="data border border-line px-2 py-1 text-[0.6875rem] text-muted">{profileOf(edition)}</span>
          </div>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={edition.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
            >
              <h3 className="mt-5 font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.4] uppercase md:mt-7">{edition.name}</h3>
              <p className="mt-2 max-w-[26ch] text-lg leading-snug text-fg/85">{edition.tagline}</p>
            </motion.div>
          </AnimatePresence>
          <SpecGrid edition={edition} className="mt-auto hidden pt-10 md:grid" />
        </div>
        <SheetBottle edition={edition} />
        <SpecGrid edition={edition} className="col-span-2 mt-6 md:hidden" />
      </div>
    </SpotlightCard>
  )
}

/** A garrafa chega inclinada a -8°, como saiu do ato 03, e assenta; inclina com o ponteiro. */
function SheetBottle({ edition }: { edition: Edition }) {
  const spot = useSpotlight()
  const fallback = useTransform(() => 0)
  const rotate = useTransform(spot?.nx ?? fallback, (v) => v * 4)
  const x = useTransform(spot?.nx ?? fallback, (v) => v * 10)
  const y = useTransform(spot?.ny ?? fallback, (v) => v * 8)

  return (
    <div className="relative self-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[340%] -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--glow) 14%, transparent), transparent 72%)' }}
      />
      <motion.div
        initial={{ opacity: 0, rotate: -8, y: -60, scale: 1.06 }}
        whileInView={{ opacity: 1, rotate: 0, y: 0, scale: 1, transition: { ...SPRING_TRAVEL, delay: 0.1 } }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.div style={{ rotate, x, y }} className="relative h-[15rem] md:h-[30rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={edition.id}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 30, rotate: 6 }}
              animate={{ opacity: 1, x: 0, rotate: 0, transition: SPRING_TRAVEL }}
              exit={{ opacity: 0, x: -30, rotate: -6, transition: { duration: 0.25 } }}
            >
              <BottleVisual
                edition={edition}
                load="lazy"
                sizes={BOTTLE_SIZES.sheet}
                className="h-full drop-shadow-[0_36px_40px_rgb(0_0_0/0.8)]"
              />
            </motion.div>
          </AnimatePresence>
          {/* Reserva o espaço da garrafa (as cópias acima são absolutas) */}
          <div className="invisible aspect-[1/3] h-full" />
        </motion.div>
      </motion.div>
    </div>
  )
}

function SpecGrid({ edition, className = '' }: { edition: Edition; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-2 md:max-w-md md:gap-3 ${className}`}>
      <SpecTile icon={Milk} term="Volume" value="1L" data />
      <SpecTile icon={Snowflake} term="Servir" value="Trincando" />
      <SpecTile icon={Sparkles} term="Perfil" value={profileOf(edition)} data />
      <SpecTile icon={Hash} term="Edição" value={`${serial(edition)} / 006`} data />
    </dl>
  )
}

function SpecTile({ icon: Icon, term, value, data = false }: { icon: LucideIcon; term: string; value: string; data?: boolean }) {
  return (
    <div className="flex items-center gap-3 border border-line bg-ink/50 p-2.5 md:p-3">
      <span className="grid size-9 shrink-0 place-items-center border border-line text-(--accent)">
        <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="label text-muted">{term}</dt>
        <dd className={data ? 'data text-xs leading-snug text-fg' : 'font-display text-base leading-tight text-fg uppercase'}>{value}</dd>
      </div>
    </div>
  )
}

/** Visão geral: a linha inteira, nenhuma edição em destaque. */
function LineupSheet({ lit }: { lit: number | null }) {
  const { select } = useEdition()
  return (
    <SpotlightCard className="flex h-full min-h-[30rem] flex-col justify-between gap-8 p-5 md:p-9">
      <div>
        <h3 className="font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.4] uppercase">Seis edições, um litro cada.</h3>
        <p className="mt-2 max-w-[30ch] text-lg leading-snug text-fg/85">Escolha uma na lista ou na barra do topo para abrir a ficha.</p>
      </div>
      <div className="mx-auto grid w-full max-w-[34rem] grid-cols-6 items-end gap-1.5 sm:gap-3" aria-hidden="true">
        {EDITIONS.map((e, i) => (
          <motion.button
            key={e.id}
            type="button"
            tabIndex={-1}
            onClick={() => select(e.id)}
            whileHover={{ y: -10, transition: { type: 'spring', stiffness: 320, damping: 20 } }}
            className={`relative isolate cursor-pointer transition-opacity ${
              lit === null ? 'opacity-100 duration-300' : lit === i ? 'opacity-100 duration-100' : 'opacity-60 duration-150'
            }`}
            style={{ translate: `0 ${i % 2 ? 6 : 0}%` }}
          >
            {/* Sorteio: luz curta atrás da garrafa da vez (só opacidade, nada se move) */}
            <span
              className={`pointer-events-none absolute top-[58%] left-1/2 -z-10 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 transition-opacity ${
                lit === i ? 'opacity-100 duration-100' : 'opacity-0 duration-300'
              }`}
              style={{ background: `radial-gradient(closest-side, color-mix(in oklab, ${e.accent} 32%, transparent), transparent)` }}
            />
            <BottleVisual
              edition={e}
              decorative
              load="lazy"
              sizes={BOTTLE_SIZES.lineup}
              className="w-full drop-shadow-[0_20px_24px_rgb(0_0_0/0.7)]"
            />
          </motion.button>
        ))}
      </div>
    </SpotlightCard>
  )
}

/* ---------------------------------------------------------------- seletor */

function SelectorCard({ lit }: { lit: number | null }) {
  const { activeId, select } = useEdition()
  const rolling = lit !== null
  return (
    <SpotlightCard className="h-full p-2 md:p-3">
      <ul aria-label="Trocar edição" className="divide-y divide-line">
        {EDITIONS.map((e, i) => {
          const isActive = activeId === e.id
          // Durante o sorteio a linha da vez manda; o indicador da ativa sai de cena.
          const isLit = lit === i
          const marked = rolling ? isLit : isActive
          return (
            <li key={e.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => select(e.id)}
                style={{ '--accent': e.accent } as CSSProperties}
                className={`group relative isolate grid w-full cursor-pointer grid-cols-[0.75rem_2.5rem_minmax(0,1fr)_1rem] items-center gap-3 px-3 py-3 text-left transition-opacity sm:grid-cols-[0.75rem_2.5rem_minmax(0,1fr)_auto_1rem] ${
                  rolling && !isLit ? 'opacity-45 duration-150' : 'opacity-100 duration-100'
                }`}
              >
                {/* Luz do sorteio: fundo translúcido + barra lateral na cor da edição */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 bg-[color-mix(in_oklab,var(--accent)_13%,transparent)] transition-opacity ${
                    isLit ? 'opacity-100 duration-75' : 'opacity-0 duration-200'
                  }`}
                >
                  <span className="absolute inset-y-0 left-0 w-0.5 bg-(--accent)" />
                </span>
                {isActive && !rolling && (
                  <motion.span
                    layoutId="bento-row"
                    transition={SPRING_INDICATOR}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]"
                  />
                )}
                <span aria-hidden="true" className="relative flex size-2 items-center justify-center">
                  <span
                    className={`absolute inset-0 rounded-full bg-(--accent) transition-opacity ${
                      (rolling ? !isLit : activeId && !isActive) ? 'opacity-35 group-hover:opacity-90' : 'opacity-100'
                    }`}
                  />
                  {isActive && !rolling && <span className="absolute -inset-1.5 rounded-full bg-(--accent) opacity-35 blur-[5px]" />}
                  {/* Brilho do sorteio: gradiente estático, só a opacidade troca a cada passo */}
                  <span
                    className={`absolute -inset-2 rounded-full bg-[radial-gradient(closest-side,var(--accent),transparent)] transition-opacity ${
                      isLit ? 'opacity-70 duration-75' : 'opacity-0 duration-200'
                    }`}
                  />
                </span>
                <span className={`data text-xs transition-colors ${isLit ? 'text-fg' : 'text-muted'}`}>{serial(e)}</span>
                <span className={`truncate font-display text-lg leading-none uppercase transition-colors ${marked ? 'text-(--accent)' : 'text-fg'}`}>
                  {e.name}
                </span>
                <span className="data hidden text-[0.6875rem] text-muted sm:block">{profileOf(e)}</span>
                <ArrowRight
                  className={`size-4 transition-[opacity,transform] duration-300 ${
                    marked ? 'text-(--accent) opacity-100' : 'text-muted opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100'
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </li>
          )
        })}
      </ul>
    </SpotlightCard>
  )
}

/* ---------------------------------------------------------------- sorteador e linha do tempo */

/**
 * "Gira e vê no que dá": sorteia uma edição com uma roleta que desacelera e abre a
 * ficha pelo mesmo `select` da lista. Cada luz do giro (halo, filete do topo, bolinhas)
 * tem uma camada fixa por edição: a cada passo só troca opacidade, nada repinta.
 */
function PickerCard({ roll }: { roll: Roll }) {
  const { activeId, select } = useEdition()
  const { phase, rollingIndex, landedIndex, start } = roll
  const busy = phase !== 'idle'
  const lit = busy ? rollingIndex : null
  const activeIndex = EDITIONS.findIndex((e) => e.id === activeId)
  // Anel: acompanha o giro; parado, fica na edição aberta (ou na última sorteada).
  const ringIndex = busy ? rollingIndex : activeIndex >= 0 ? activeIndex : landedIndex
  const current = lit !== null ? EDITIONS[lit] : null
  const landed = landedIndex !== null ? EDITIONS[landedIndex] : null

  return (
    <SpotlightCard className="@container flex h-full min-h-[18rem] flex-col p-6">
      {/* Marca d'água: emblema plano, cinza, recortado no canto (sem brilho nem blur) */}
      <BrandLogo
        variant="symbol"
        className="pointer-events-none absolute -top-[8%] -right-[22%] -z-10 h-[82%] text-fg opacity-[0.06]"
      />

      {/* Luz do sorteio: halo radial + filete no topo, uma camada por edição */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {EDITIONS.map((e, i) => (
          <span
            key={e.id}
            className={`absolute inset-0 transition-opacity ${lit === i ? 'opacity-100 duration-75' : 'opacity-0 duration-300'}`}
            style={{ background: `radial-gradient(130% 95% at 80% 0%, color-mix(in oklab, ${e.accent} 18%, transparent), transparent 72%)` }}
          >
            <span
              className="absolute inset-x-0 top-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${e.accent} 25%, ${e.accent} 75%, transparent)` }}
            />
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p className="data text-[0.6875rem] text-fg/60">Indeciso?</p>
        <ul aria-label="Abrir uma edição" className="-mr-1 flex items-center">
          {EDITIONS.map((e, i) => {
            const isLit = lit === i
            const ringed = ringIndex === i
            return (
              <li key={e.id}>
                <button
                  type="button"
                  aria-label={`Abrir edição ${serial(e)}, ${e.name}`}
                  aria-pressed={activeId === e.id}
                  aria-disabled={busy}
                  onClick={() => !busy && select(e.id)}
                  className="group/dot relative grid size-5.5 cursor-pointer place-items-center aria-disabled:cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full transition-opacity ${isLit ? 'opacity-80 duration-75' : 'opacity-0 duration-200'}`}
                    style={{ background: `radial-gradient(closest-side, ${e.accent}, transparent)` }}
                  />
                  <span
                    aria-hidden="true"
                    className={`relative size-2.5 rounded-full transition-[scale] duration-150 ${
                      isLit ? 'scale-125' : 'scale-100 group-hover/dot:scale-115 group-aria-disabled/dot:scale-100'
                    }`}
                    style={{ backgroundColor: e.accent }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute size-[1.125rem] rounded-full border border-fg transition-[opacity,scale] duration-150 ${
                      ringed ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-auto pt-10">
        <h3 className="font-display text-3xl leading-[1.06] uppercase">
          <span className="block">Gira e vê</span>
          <span className="block">no que dá.</span>
        </h3>
        <p className="mt-2 text-lg leading-snug text-fg/85 md:text-base xl:text-lg">Sem pensar demais!</p>
      </div>

      <RollButton phase={phase} current={current} onRoll={start} />

      <p className="sr-only" aria-live="polite">
        {landed ? `Edição sorteada: ${serialOfTotal(landed)}, ${landed.name}.` : ''}
      </p>
    </SpotlightCard>
  )
}

/**
 * Mesma linguagem do EXPLORAR da navbar: no hover o preto varre da esquerda (inversão),
 * o texto rola e a seta atravessa na diagonal. Durante o sorteio o botão fica invertido,
 * com a borda na cor da vez; largura e altura travadas para o rótulo trocar sem pular.
 */
function RollButton({ phase, current, onRoll }: { phase: RollPhase; current: Edition | null; onRoll: () => void }) {
  const busy = phase !== 'idle'
  return (
    <motion.button
      type="button"
      onClick={onRoll}
      aria-disabled={busy}
      aria-busy={busy}
      whileTap={busy ? undefined : { scale: 0.96 }}
      animate={phase === 'landed' ? { scale: [1, 1.035, 1] } : { scale: 1 }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
      style={{ borderColor: current?.accent ?? 'var(--color-fg)' }}
      className={`group/roll relative isolate mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden border border-fg px-4 font-display text-lg leading-none tracking-[0.04em] uppercase transition-[color,border-color] duration-300 nav-ease aria-disabled:cursor-progress ${
        busy ? 'text-fg' : 'text-ink hover:text-fg focus-visible:text-fg'
      }`}
    >
      {/* Fundo branco + varredura escura; só scale (compositor) */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-fg">
        <span
          className={`absolute inset-0 origin-left bg-ink transition-[scale] duration-500 nav-ease ${
            busy ? 'scale-x-100' : 'scale-x-0 group-hover/roll:scale-x-100 group-focus-visible/roll:scale-x-100'
          }`}
        />
      </span>

      {phase === 'idle' && (
        <>
          <span className="relative block h-[1.6em] overflow-hidden leading-[1.6]">
            <span className="block transition-[translate] duration-500 nav-ease group-hover/roll:-translate-y-full group-focus-visible/roll:-translate-y-full">
              Sortear edição
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 block translate-y-full transition-[translate] duration-500 nav-ease group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0"
            >
              Sortear edição
            </span>
          </span>
          <span aria-hidden="true" className="relative size-4 overflow-hidden">
            <ArrowUpRight
              className="absolute inset-0 size-4 transition-[translate] duration-500 nav-ease group-hover/roll:translate-x-full group-hover/roll:-translate-y-full group-focus-visible/roll:translate-x-full group-focus-visible/roll:-translate-y-full"
              strokeWidth={2.5}
            />
            <ArrowUpRight
              className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-[translate] delay-75 duration-500 nav-ease group-hover/roll:translate-x-0 group-hover/roll:translate-y-0 group-focus-visible/roll:translate-x-0 group-focus-visible/roll:translate-y-0"
              strokeWidth={2.5}
            />
          </span>
        </>
      )}

      {phase === 'rolling' && current && (
        <span className="flex items-baseline gap-2">
          Sorteando…
          <span className="data animate-pulse text-xs" style={{ color: current.accent }}>
            {serial(current)}
          </span>
        </span>
      )}

      {phase === 'landed' && current && (
        <span className="truncate">
          <span style={{ color: current.accent }}>Nº {serial(current)}</span>
          <span className="hidden @min-[15rem]:inline"> · {current.shortName}</span>
        </span>
      )}
    </motion.button>
  )
}

function TimelineCard() {
  const scrollTo = useScrollTo()
  return (
    <SpotlightCard className="flex h-full min-h-[18rem] flex-col justify-between gap-6 p-6">
      <h3 className="max-w-[12ch] font-display text-3xl leading-[0.95] uppercase">Da resenha ao amanhecer</h3>
      <ol className="relative space-y-1 border-l border-line">
        {ACTS.map((a, i) => (
          <li key={a.n}>
            <button
              type="button"
              onClick={() => scrollTo(actScrollTarget(i) ?? '#atos')}
              className="group relative flex w-full cursor-pointer items-baseline gap-3 py-1.5 pl-4 text-left"
            >
              <span
                aria-hidden="true"
                className="absolute top-1/2 -left-[4.5px] size-2 -translate-y-1/2 rounded-full border border-(--accent) bg-ink transition-colors group-hover:bg-(--accent)"
              />
              <span className="font-display text-2xl leading-none">
                {a.time}
                <span className="normal-case">h</span>
              </span>
              <span className="label text-muted transition-colors group-hover:text-fg">{a.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </SpotlightCard>
  )
}
