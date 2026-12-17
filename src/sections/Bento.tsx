import type { CSSProperties, ReactNode } from 'react'
import { AnimatePresence, motion, useTransform, type Variants } from 'framer-motion'
import { ArrowRight, Hash, Milk, Snowflake, Sparkles, type LucideIcon } from 'lucide-react'
import { BOTTLE_SIZES } from '../components/bottle/bottle-sizes'
import { BottleVisual } from '../components/bottle/BottleVisual'
import { BrandLogo } from '../components/brand/BrandLogo'
import { SpotlightCard } from '../components/ui/SpotlightCard'
import { useSpotlight } from '../components/ui/spotlight-context'
import { EDITIONS, serial, serialOfTotal, type Edition } from '../data/flavors'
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

export function Bento() {
  const { active } = useEdition()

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
          {active ? <EditionSheet edition={active} /> : <LineupSheet />}
        </Reveal>
        <Reveal delay={0.08} className="md:col-span-2">
          <SelectorCard />
        </Reveal>
        <Reveal delay={0.14}>
          <ManifestoCard />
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
function LineupSheet() {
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
            className="cursor-pointer"
            style={{ translate: `0 ${i % 2 ? 6 : 0}%` }}
          >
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

function SelectorCard() {
  const { activeId, select } = useEdition()
  return (
    <SpotlightCard className="h-full p-2 md:p-3">
      <ul aria-label="Trocar edição" className="divide-y divide-line">
        {EDITIONS.map((e) => {
          const isActive = activeId === e.id
          return (
            <li key={e.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => select(e.id)}
                style={{ '--accent': e.accent } as CSSProperties}
                className="group relative isolate grid w-full cursor-pointer grid-cols-[0.75rem_2.5rem_minmax(0,1fr)_1rem] items-center gap-3 px-3 py-3 text-left sm:grid-cols-[0.75rem_2.5rem_minmax(0,1fr)_auto_1rem]"
              >
                {isActive && (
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
                      activeId && !isActive ? 'opacity-35 group-hover:opacity-90' : 'opacity-100'
                    }`}
                  />
                  {isActive && <span className="absolute -inset-1.5 rounded-full bg-(--accent) opacity-35 blur-[5px]" />}
                </span>
                <span className="data text-xs text-muted">{serial(e)}</span>
                <span className={`truncate font-display text-lg leading-none uppercase transition-colors ${isActive ? 'text-(--accent)' : 'text-fg'}`}>
                  {e.name}
                </span>
                <span className="data hidden text-[0.6875rem] text-muted sm:block">{profileOf(e)}</span>
                <ArrowRight
                  className={`size-4 transition-[opacity,transform] duration-300 ${
                    isActive ? 'text-(--accent) opacity-100' : 'text-muted opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100'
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

/* ---------------------------------------------------------------- manifesto e linha do tempo */

function ManifestoCard() {
  const { active } = useEdition()
  return (
    <SpotlightCard className="glow-shift logo-shine-trigger flex h-full min-h-[18rem] flex-col justify-between p-6">
      <div className="relative self-start">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--glow) 16%, transparent), transparent 70%)' }}
        />
        {/* Luz de passagem no hover (index.css, .logo-shine); prata quando nenhuma edição está ativa */}
        <span className="contents" style={{ '--logo-shine': active ? 'var(--accent)' : '#9AA3B2' } as CSSProperties}>
          <BrandLogo variant="symbol" className="logo-shine relative h-20 text-fg" />
        </span>
      </div>
      <div>
        <p className="data text-[0.6875rem] text-muted">Em pleno 2026</p>
        <p className="mt-2 font-display text-3xl leading-[0.95] uppercase">O shape fala.</p>
        <p className="mt-1 font-display text-3xl leading-[0.95] text-(--accent) uppercase transition-colors duration-700">A noite é nossa.</p>
      </div>
    </SpotlightCard>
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
              <span className="font-display text-2xl leading-none">{a.time}</span>
              <span className="label text-muted transition-colors group-hover:text-fg">{a.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </SpotlightCard>
  )
}
