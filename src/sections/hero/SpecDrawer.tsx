import { useEffect, useRef, type CSSProperties } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { Gauge, Hash, Milk, Snowflake, Sparkles, X, type LucideIcon } from 'lucide-react'
import {
  EDITIONS,
  editionChips,
  editionSpecs,
  PRODUCT_TYPE,
  profileOf,
  serial,
  type Edition,
  type SpecKey,
} from '../../data/flavors'
import { EASE_IN, EASE_OUT } from '../../lib/motion'
import { useEdition } from '../../state/edition-context'

export const SPEC_DRAWER_ID = 'ficha-drawer'

const SPEC_ICONS: Record<SpecKey, LucideIcon> = {
  volume: Milk,
  serve: Snowflake,
  texture: Sparkles,
  profile: Gauge,
  edition: Hash,
}

/** Entrada do painel: só transform e opacity. */
const PANEL_EASE = [0.32, 0.72, 0, 1] as const

const crossfade: Variants = {
  enter: { opacity: 0, y: 8 },
  center: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.14, ease: EASE_IN } },
}

interface SpecDrawerProps {
  edition: Edition
  /** side: painel lateral de vidro no desktop; sheet: bottom sheet no celular. */
  variant: 'side' | 'sheet'
  onClose: () => void
}

/**
 * Ficha técnica do modo destaque, dentro do próprio Hero. Não modal (aria-modal="false"):
 * os cards 001–006 e a garrafa seguem interativos. Troca de edição com o painel aberto
 * faz cross-fade do conteúdo sem fechar e reabrir.
 */
export function SpecDrawer({ edition, variant, onClose }: SpecDrawerProps) {
  const { select } = useEdition()
  const closeRef = useRef<HTMLButtonElement>(null)
  const side = variant === 'side'

  // Ao abrir, o foco vai para o fechar (o primeiro controle do painel), sem rolar a página.
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <motion.aside
      id={SPEC_DRAWER_ID}
      role="dialog"
      aria-modal="false"
      aria-labelledby="ficha-drawer-titulo"
      initial={side ? { x: '104%', opacity: 0.6 } : { y: '100%' }}
      animate={side ? { x: 0, opacity: 1 } : { y: 0 }}
      exit={
        side
          ? { x: '104%', opacity: 0.6, transition: { duration: 0.32, ease: EASE_IN } }
          : { y: '100%', transition: { duration: 0.28, ease: EASE_IN } }
      }
      transition={{ duration: 0.55, ease: PANEL_EASE }}
      style={{ '--accent': edition.accent } as CSSProperties}
      className={`flex flex-col overflow-hidden border border-white/10 bg-[#09090d]/78 text-fg backdrop-blur-xl ${
        side
          ? 'absolute top-3 right-4 bottom-1 z-50 w-[min(30rem,40vw)] min-w-[22rem] md:right-10'
          : 'fixed inset-x-0 bottom-0 z-[46] max-h-[82svh] rounded-t-2xl border-b-0'
      }`}
    >
      {/* Fio de luz na cor da edição, no topo do vidro */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-(--accent) to-transparent opacity-70 transition-colors duration-700"
      />

      {/* Cabeçalho fixo */}
      <header className={`relative shrink-0 border-b border-white/8 ${side ? 'px-6 pt-5 pb-4' : 'px-5 pt-2.5 pb-3.5'}`}>
        {!side && <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-white/20" />}
        <div className="flex items-start justify-between gap-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={edition.id} variants={crossfade} initial="enter" animate="center" exit="exit" className="min-w-0">
              <p className="data flex items-center gap-2 text-[0.6875rem] text-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-(--accent)" />
                Nº {serial(edition)} / Ficha técnica
              </p>
              <h2 id="ficha-drawer-titulo" className="mt-2 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] leading-[0.95] text-white uppercase">
                {edition.name}
              </h2>
            </motion.div>
          </AnimatePresence>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha técnica"
            className="grid size-10 shrink-0 cursor-pointer place-items-center border border-white/12 text-fg/80 transition-colors hover:border-(--accent)/60 hover:text-fg"
          >
            <X className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Corpo rolável: só ele rola (Lenis ignora; o scroll não vaza para a página) */}
      <div data-lenis-prevent className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${side ? 'px-6 py-5' : 'px-5 py-4'}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={edition.id} variants={crossfade} initial="enter" animate="center" exit="exit">
            <p className="text-lg leading-snug font-medium text-fg">{edition.tagline}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{PRODUCT_TYPE} de 1L.</p>

            <ul aria-label="Atributos da edição" className="mt-4 flex flex-wrap gap-1.5">
              {editionChips(edition).map((chip) => (
                <li key={chip} className="data border border-white/14 px-2 py-1 text-[0.625rem] text-fg/80">
                  {chip}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-2">
              {editionSpecs(edition).map((spec) => {
                const Icon = SPEC_ICONS[spec.key]
                return (
                  <div
                    key={spec.key}
                    className={`flex items-center gap-3 border border-white/8 bg-black/25 p-2.5 ${spec.key === 'edition' ? 'col-span-2' : ''}`}
                  >
                    <span className="grid size-8 shrink-0 place-items-center border border-white/10 text-(--accent) transition-colors duration-700">
                      <Icon className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="label text-[0.6875rem] text-muted">{spec.term}</dt>
                      <dd className={spec.data ? 'data text-xs leading-snug text-fg' : 'font-display text-base leading-tight text-fg uppercase'}>
                        {spec.value}
                      </dd>
                    </div>
                  </div>
                )
              })}
            </dl>

            <p className="mt-4 flex items-center gap-2.5 border border-white/8 px-3 py-2.5 text-sm text-fg/90">
              <span className="data border border-fg/40 px-1.5 py-0.5 text-[0.6875rem] font-bold">+18</span>
              Beba com moderação.
            </p>
          </motion.div>
        </AnimatePresence>

        {/* A linha inteira: trocar daqui mantém o painel aberto */}
        <nav aria-label="Outras edições" className="mt-7">
          <p className="label text-[0.6875rem] text-muted">A linha de 1L</p>
          <ul className="mt-2 divide-y divide-white/6 border-y border-white/6">
            {EDITIONS.map((e) => {
              const current = e.id === edition.id
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    aria-current={current || undefined}
                    onClick={() => select(e.id)}
                    style={{ '--accent': e.accent } as CSSProperties}
                    className="group grid w-full cursor-pointer grid-cols-[0.5rem_2.25rem_minmax(0,1fr)_auto] items-center gap-3 py-2.5 text-left"
                  >
                    <span aria-hidden="true" className={`size-1.5 rounded-full bg-(--accent) ${current ? '' : 'opacity-40 group-hover:opacity-90'}`} />
                    <span className="data text-[0.6875rem] text-muted">{serial(e)}</span>
                    <span className={`font-display text-base leading-none uppercase ${current ? 'text-white' : 'text-fg/70 group-hover:text-fg'}`}>
                      {e.shortName}
                    </span>
                    <span className="data hidden text-[0.625rem] text-muted xs:block">{profileOf(e)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {/* Rodapé discreto */}
      <footer
        className={`flex shrink-0 items-center justify-end gap-3 border-t border-white/8 ${
          side ? 'px-6 py-3.5' : 'px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          className="label inline-flex h-10 cursor-pointer items-center gap-2 text-muted transition-colors hover:text-fg"
        >
          Fechar
          <kbd className="data hidden border border-white/15 px-1.5 py-px text-[0.625rem] text-muted sm:inline">Esc</kbd>
        </button>
      </footer>
    </motion.aside>
  )
}
