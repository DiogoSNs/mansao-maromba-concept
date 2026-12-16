import { useEffect, useRef, useState } from 'react'
import { motionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { EDITIONS, type Edition } from '../../data/flavors'
import { useIsDesktop } from '../../lib/use-media-query'
import { useScrollTo } from '../../lib/use-scroll-to'
import { useEdition } from '../../state/edition-context'
import { actScrollTarget, registerActsSection } from './act-nav'
import { ACT_FOCUS, ACTS, actIndexAt } from './acts-data'
import { ActsStage } from './ActsStage'
import type { StageLayout } from './poses'

/**
 * Seção travada em 3 atos. Um único progresso de scroll (Lenis → useScroll → useSpring)
 * dirige as três cenas; com prefers-reduced-motion, as cenas viram três quadros estáticos.
 */
export function Acts() {
  const reduce = useReducedMotion()
  const desktop = useIsDesktop()
  const { active } = useEdition()
  const scrollTo = useScrollTo()

  // Sem edição escolhida, a 001 protagoniza em luz neutra (o acento continua Bone).
  const lead = active ?? EDITIONS[0]
  const others = EDITIONS.filter((e) => e.id !== lead.id)
  const layout: StageLayout = desktop ? 'desktop' : 'mobile'

  const shared = {
    lead,
    others,
    layout,
    onJump: (i: number) => scrollTo(actScrollTarget(i) ?? `#ato-${ACTS[i].n}`),
    onRitual: () => scrollTo('#ficha'),
  }

  return reduce ? <StillActs {...shared} /> : <ScrubbedActs {...shared} />
}

interface SharedProps {
  lead: Edition
  others: readonly Edition[]
  layout: StageLayout
  onJump: (i: number) => void
  onRitual: () => void
}

function ScrubbedActs(props: SharedProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // O Lenis já suaviza a rolagem; a mola só tira o degrau dos saltos (teclado, âncoras).
  const progress = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.3, restDelta: 0.0005 })
  const [act, setAct] = useState(0)
  const actRef = useRef(0)

  // Só toca no estado do React quando o ato muda: o resto do palco anda por motion values,
  // sem re-render por quadro.
  useMotionValueEvent(progress, 'change', (p) => {
    const next = actIndexAt(p)
    if (next === actRef.current) return
    actRef.current = next
    setAct(next)
  })

  useEffect(() => registerActsSection(ref.current, false), [])

  return (
    <section ref={ref} id="atos" aria-labelledby="atos-titulo" className="relative z-0 h-[420svh]">
      <h2 id="atos-titulo" className="sr-only">
        A noite em três atos
      </h2>
      <div className="sticky top-0 h-svh min-h-[34rem]">
        <ActsStage progress={progress} act={act} {...props} />
      </div>
    </section>
  )
}

/** Movimento reduzido: cada ato é um quadro parado, na pose em que fica composto. */
function StillActs(props: SharedProps) {
  const ref = useRef<HTMLElement>(null)
  const [frames] = useState(() => ACT_FOCUS.map((p) => motionValue<number>(p)))

  useEffect(() => registerActsSection(ref.current, true), [])

  return (
    <section ref={ref} id="atos" aria-labelledby="atos-titulo" className="relative z-0">
      <h2 id="atos-titulo" className="sr-only">
        A noite em três atos
      </h2>
      {frames.map((progress, i) => (
        <div key={ACTS[i].n} id={`ato-${ACTS[i].n}`} className="relative h-svh min-h-[36rem] scroll-mt-0 border-b border-line">
          <ActsStage progress={progress} act={i} still {...props} />
        </div>
      ))}
    </section>
  )
}
