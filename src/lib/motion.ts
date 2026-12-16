import { motionValue, type Transition } from 'framer-motion'

/** Curvas e molas compartilhadas: uma família de timing para a página inteira. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const
export const EASE_IN = [0.55, 0, 0.75, 0.06] as const

/** Viagem da garrafa (layoutId): pesada o bastante para parecer objeto, sem quicar demais. */
export const SPRING_TRAVEL: Transition = { type: 'spring', stiffness: 125, damping: 22, mass: 1.1 }
/** Indicadores (layoutId de cards e linhas): rápido e firme. */
export const SPRING_INDICATOR: Transition = { type: 'spring', stiffness: 420, damping: 38 }
/** Parallax do ponteiro: segue o mouse com atraso suave. */
export const SPRING_PARALLAX = { stiffness: 55, damping: 18, mass: 0.7 }

/**
 * Ponteiro normalizado (-1 a 1, centro da tela = 0), compartilhado pela página.
 * Só escuta em dispositivos com ponteiro fino; no toque fica parado em 0.
 */
export const pointerX = motionValue(0)
export const pointerY = motionValue(0)

let bound = false
export function bindPointer() {
  if (bound || typeof window === 'undefined') return
  bound = true
  if (!window.matchMedia('(pointer: fine)').matches) return
  window.addEventListener(
    'pointermove',
    (e) => {
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1)
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}
