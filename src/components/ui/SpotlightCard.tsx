import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { SpotlightContext } from './spotlight-context'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  /** Sobrescreve --accent para o card representar uma edição específica. */
  accent?: string
}

/**
 * Card de portfólio: superfície escura com borda fina; no hover, um foco de luz na cor
 * --accent segue o ponteiro por dentro e acende só a borda perto dele.
 * Os focos andam por transform (compositor); nada repinta a cada movimento.
 */
export function SpotlightCard({ children, className = '', accent }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const nx = useSpring(rawX, { stiffness: 120, damping: 20 })
  const ny = useSpring(rawY, { stiffness: 120, damping: 20 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
    rawX.set(((e.clientX - r.left) / r.width) * 2 - 1)
    rawY.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const onLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <SpotlightContext.Provider value={{ nx, ny }}>
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`group/spot relative isolate overflow-hidden border border-line bg-surface/88 ${className}`}
        style={accent ? ({ '--accent': accent } as CSSProperties) : undefined}
      >
        {/* Sem backdrop-filter: sobre o céu animado ele seria recalculado a cada quadro. */}
        {/* Luz de topo: a superfície parece ter espessura */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-linear-to-b from-white/[0.035] to-transparent" />
        {/* Foco interno */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100">
          <motion.span
            style={{ x, y }}
            className="absolute -top-[220px] -left-[220px] size-[440px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_13%,transparent),transparent)]"
          />
        </span>
        {/* Borda acesa perto do ponteiro */}
        <span aria-hidden="true" className="spot-border pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100">
          <motion.span
            style={{ x, y }}
            className="absolute -top-[150px] -left-[150px] block size-[300px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_85%,white),transparent)]"
          />
        </span>
        {children}
      </div>
    </SpotlightContext.Provider>
  )
}
