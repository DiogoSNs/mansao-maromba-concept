import { createContext, useContext } from 'react'
import type { MotionValue } from 'framer-motion'

export interface SpotlightContextValue {
  /** Ponteiro dentro do card, -1 a 1 (suavizado). 0 fora do card. */
  nx: MotionValue<number>
  ny: MotionValue<number>
}

export const SpotlightContext = createContext<SpotlightContextValue | null>(null)

export const useSpotlight = () => useContext(SpotlightContext)
