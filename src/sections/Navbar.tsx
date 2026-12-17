import type { MouseEvent } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { BrandLogo } from '../components/brand/BrandLogo'
import { EDITION_COUNT, serial } from '../data/flavors'
import { useScrollTo } from '../lib/use-scroll-to'
import { useEdition } from '../state/edition-context'
import { actScrollTarget } from './acts/act-nav'

export function Navbar() {
  const { active } = useEdition()
  const scrollTo = useScrollTo()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 })

  const explore = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollTo(actScrollTarget(0) ?? '#atos')
  }
  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollTo(0)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-linear-to-b from-ink via-ink/80 to-transparent">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 md:h-[4.75rem] md:px-10"
      >
        <a
          href="#topo"
          onClick={toTop}
          className="flex shrink-0 items-center gap-2 font-display text-lg leading-none tracking-[0.01em] whitespace-nowrap uppercase sm:gap-2.5 sm:text-2xl"
        >
          <BrandLogo variant="symbol" className="h-7 sm:h-9 md:h-10" />
          Mansão Maromba
        </a>

        {/* Indicador da edição ativa: ponto com brilho na cor da edição */}
        <p className="flex min-w-0 items-center gap-2.5 text-muted">
          <span aria-hidden="true" className="relative flex size-2 shrink-0 items-center justify-center">
            <span
              className="absolute inset-0 rounded-full bg-(--accent) transition-[background-color,opacity] duration-700"
              style={{ opacity: active ? 1 : 0.5 }}
            />
            {active && (
              <span className="absolute -inset-1.5 rounded-full bg-(--accent) opacity-30 blur-[6px] transition-colors duration-700" />
            )}
          </span>
          <span className="relative flex min-w-0 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active?.id ?? 'all'}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-110%', opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="flex min-w-0 items-baseline gap-2"
              >
                {active ? (
                  <>
                    <span className="data text-[0.6875rem] text-fg sm:text-xs">
                      <span className="hidden sm:inline">Nº </span>
                      {serial(active)}
                    </span>
                    <span className="label hidden truncate md:inline">{active.name}</span>
                  </>
                ) : (
                  <>
                    <span className="data text-[0.6875rem] text-fg sm:text-xs">{String(EDITION_COUNT).padStart(2, '0')}</span>
                    <span className="label hidden sm:inline">edições</span>
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>

        <a
          href="#atos"
          onClick={explore}
          className="group relative isolate inline-flex h-10 shrink-0 items-center gap-1.5 px-4 font-display text-base leading-none tracking-[0.04em] text-ink uppercase sm:px-5 md:h-11 md:px-7 md:text-lg"
        >
          {/* Chanfro numa camada própria: o clip-path no link cortaria o anel de foco. */}
          <span
            aria-hidden="true"
            className="chamfer absolute inset-0 -z-10 bg-fg transition-colors duration-300 group-hover:bg-(--accent) group-focus-visible:bg-(--accent) group-active:brightness-90"
          />
          Explorar
          <ArrowDownRight
            className="hidden size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:block"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </a>
      </nav>

      {/* Progresso da noite: hairline com a parte percorrida na cor da edição */}
      <div aria-hidden="true" className="relative h-px bg-line">
        <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-(--accent) transition-colors duration-700" />
      </div>
    </header>
  )
}
