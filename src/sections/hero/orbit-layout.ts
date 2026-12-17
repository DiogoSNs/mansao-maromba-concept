import type { EditionId } from '../../data/flavors'

/**
 * Posição de cada garrafa na visão geral, ao redor do título.
 * x/y = centro da garrafa em % do palco; h = altura em % do palco; r = inclinação.
 * "front" passa na frente das letras, "back" fica atrás.
 */
export interface OrbitSlot {
  mobile: { x: number; y: number; h: number }
  desktop: { x: number; y: number; h: number }
  /** Tablet em retrato (768px+ sem a composição larga): ajuste fino onde a garrafa cobriria a frase. */
  tablet?: { x: number; y: number }
  r: number
  layer: 'front' | 'back'
}

export const ORBIT: Record<EditionId, OrbitSlot> = {
  '01': { mobile: { x: 17, y: 19, h: 31 }, desktop: { x: 22, y: 31, h: 48 }, r: -14, layer: 'back' },
  '02': { mobile: { x: 83, y: 17, h: 32 }, desktop: { x: 78, y: 27, h: 50 }, r: 12, layer: 'front' },
  '03': { mobile: { x: 10, y: 79, h: 25 }, desktop: { x: 7, y: 67, h: 38 }, r: 9, layer: 'front' },
  '04': { mobile: { x: 90, y: 81, h: 27 }, desktop: { x: 93, y: 70, h: 40 }, r: -11, layer: 'back' },
  '05': { mobile: { x: 35, y: 86, h: 22 }, desktop: { x: 33, y: 77, h: 34 }, r: -6, layer: 'front' },
  '06': { mobile: { x: 65, y: 85, h: 24 }, desktop: { x: 66, y: 79, h: 36 }, tablet: { x: 71, y: 88 }, r: 15, layer: 'front' },
}

/** Ordem de entrada por importância: primeiro as da frente (que cruzam as letras), depois as do fundo. */
export const ENTRY_ORDER: readonly EditionId[] = ['02', '03', '05', '06', '01', '04']
