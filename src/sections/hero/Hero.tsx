import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { prefetchStageWhenIdle } from '../../components/bottle/bottle-sizes'
import { EDITION_COUNT, type EditionId } from '../../data/flavors'
import { bindPointer, pointerX, pointerY, SPRING_PARALLAX } from '../../lib/motion'
import { useEdition } from '../../state/edition-context'
import { EditionBar } from './EditionBar'
import { editionCardId } from './ids'
import { HeroCosmos } from './HeroCosmos'
import { HeroFocus } from './HeroFocus'
import { HeroOverview } from './HeroOverview'

export function Hero() {
  const { active, activeId, clear } = useEdition()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!reduce) bindPointer()
  }, [reduce])

  // Primeira dobra pronta: aquece as fotos grandes do palco com a rede ociosa.
  useEffect(() => prefetchStageWhenIdle(), [])

  // Parallax: ponteiro suavizado por mola + saída do hero no scroll. Zerado sem movimento.
  const sx = useSpring(pointerX, SPRING_PARALLAX)
  const sy = useSpring(pointerY, SPRING_PARALLAX)
  const px = useTransform(sx, (v) => (reduce ? 0 : v))
  const py = useTransform(sy, (v) => (reduce ? 0 : v))
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scroll = useTransform(scrollYProgress, (v) => (reduce ? 0 : v))

  // Edição que acabou de sair do destaque: na volta, ela viaja de novo até a órbita.
  const [trail, setTrail] = useState<{ current: EditionId | null; previous: EditionId | null }>({
    current: activeId,
    previous: null,
  })
  if (trail.current !== activeId) setTrail({ current: activeId, previous: trail.current })
  const returningId = activeId === null ? trail.previous : null

  // Saindo do destaque (botão ou Esc), o foco que estava no palco que some volta para o
  // card da edição que estava ativa, sem rolar a página.
  useEffect(() => {
    if (!returningId) return
    const el = document.activeElement
    if (el && el !== document.body && !el.closest('[data-hero-focus]')) return
    document.getElementById(editionCardId(returningId))?.focus({ preventScroll: true })
  }, [returningId])

  return (
    <section
      ref={ref}
      id="topo"
      aria-label="Edições do Combo de 1L"
      className="relative flex h-svh min-h-[40rem] flex-col pt-16 md:min-h-[46rem] md:pt-[4.75rem]"
    >
      <HeroCosmos px={px} py={py} scroll={scroll} focused={Boolean(active)} />

      {/* Luz atmosférica da edição ativa: baixa, para o chão continuar preto. */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="glow"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="glow-shift pointer-events-none absolute top-[55%] left-1/2 aspect-square w-[120vmax] -translate-x-1/2 -translate-y-1/2 wide:w-[80vmax]"
            style={{
              background:
                'radial-gradient(closest-side, color-mix(in oklab, var(--glow) 14%, transparent), color-mix(in oklab, var(--glow) 4%, transparent) 50%, transparent 72%)',
            }}
          />
        )}
      </AnimatePresence>

      <div className="relative isolate flex-1">
        <AnimatePresence>
          {active ? (
            <HeroFocus key="focus" edition={active} onBack={clear} />
          ) : (
            <HeroOverview key="overview" px={px} py={py} scroll={scroll} returningId={returningId} />
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-40 px-3 pt-2 pb-3 sm:px-4 md:px-10 md:pt-3 md:pb-6">
        <EditionBar />
      </div>

      <p className="sr-only" aria-live="polite">
        {active
          ? `Edição ${active.number} de ${EDITION_COUNT}: ${active.name}. ${active.tagline}`
          : `Visão geral: ${EDITION_COUNT} edições.`}
      </p>
    </section>
  )
}
