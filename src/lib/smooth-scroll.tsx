import type { ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'

/**
 * Lenis na raiz. Com prefers-reduced-motion a rolagem fica nativa (sem suavização).
 * O useScroll do Framer Motion lê o scroll da janela, que o Lenis move de verdade:
 * os dois funcionam juntos sem ponte manual.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <ReactLenis root options={{ lerp: 0.085, wheelMultiplier: 0.95, anchors: true, autoRaf: true }}>
      {children}
    </ReactLenis>
  )
}
