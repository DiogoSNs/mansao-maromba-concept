import { useCallback } from 'react'
import { useLenis } from 'lenis/react'

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

/** Rola até um alvo (px, seletor ou elemento) pelo Lenis, com fallback nativo. */
export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (target: number | string | HTMLElement) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.6, easing: easeOutExpo })
        return
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target })
        return
      }
      const el = typeof target === 'string' ? document.querySelector(target) : target
      el?.scrollIntoView()
    },
    [lenis],
  )
}
