import { STOPS } from './acts-data'

/**
 * Pose de uma garrafa no palco, relativa ao centro: x em vw, y em svh, escala,
 * rotação em graus e opacidade. Uma pose por parada de STOPS.
 *
 * A altura base da garrafa é a MAIOR que ela atinge (82svh desktop, 46svh celular):
 * as escalas ficam em torno de 1 ou abaixo, então a foto nunca é ampliada além do nativo.
 */
export interface Pose {
  x: number
  y: number
  s: number
  r: number
  o: number
}

export type StageLayout = 'desktop' | 'mobile'

/** Seis vagas do leque; a garrafa ativa entra na vaga 2 (logo à esquerda do centro). */
export const FAN = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5] as const
export const LEAD_SLOT = 2

const p = (x: number, y: number, s: number, r: number, o = 1): Pose => ({ x, y, s, r, o })

/**
 * Garrafa ativa: sai do hero (fica parada no meio da tela enquanto o palco sobe por baixo
 * das pulseiras), entra no leque, cresce em diagonal no ato 02 e fecha em macro no ato 03.
 */
export function leadTrack(layout: StageLayout): Pose[] {
  const off = FAN[LEAD_SLOT]
  if (layout === 'desktop') {
    const cx = -12
    return [
      p(0, -100, 0.36, -14, 0),
      p(-4, -62, 0.4, -9),
      p(cx + off * 1.2, 6, 0.46, off * 1.5),
      p(cx + off * 9, 5, 0.52, off * 6),
      p(cx + off * 9.3, 4, 0.52, off * 6),
      p(-17, 2, 0.9, 14),
      p(-16, 0, 0.93, 14),
      p(-3, 9, 1.08, -8),
      p(-3, 6, 1.14, -8),
      p(-3, 12, 1.14, -8),
    ]
  }
  return [
    p(0, -100, 0.34, -14, 0),
    p(0, -66, 0.4, -9),
    p(off * 2, -8, 0.5, off * 1.5),
    p(off * 13, -9, 0.52, off * 6),
    p(off * 13.5, -9, 0.52, off * 6),
    p(-6, -12, 0.8, 14),
    p(-5, -13, 0.82, 14),
    p(6, -11, 0.84, -8),
    p(6, -12, 0.86, -8),
    p(6, -12, 0.86, -8),
  ]
}

/** As outras cinco: formam o esquadrão no ato 01 e recuam em profundidade no ato 02. */
export function otherTrack(layout: StageLayout, off: number): Pose[] {
  const a = Math.abs(off)
  if (layout === 'desktop') {
    const cx = -12
    const fanY = 10 + off * off * 1.1
    const fanS = 0.47 - a * 0.025
    const gone = p(cx + off * 3, -8, 0.24, off * 2, 0)
    return [
      p(cx, 30, 0.3, 0, 0),
      p(cx, 26, 0.32, 0, 0),
      p(cx + off * 1.2, 10, 0.42, off * 1.5),
      p(cx + off * 9, fanY, fanS, off * 6),
      p(cx + off * 9.3, fanY - 1, fanS, off * 6.4),
      gone,
      gone,
      gone,
      gone,
      gone,
    ]
  }
  // Celular: o esquadrão fica abaixo da tipografia do ato 01, que sobe para ler inteira.
  const fanY = -7 + off * off * 0.8
  const fanS = 0.36 - a * 0.02
  const gone = p(off * 5, -24, 0.2, off * 2, 0)
  return [
    p(0, 4, 0.3, 0, 0),
    p(0, 0, 0.32, 0, 0),
    p(off * 2, -7, 0.36, off * 1.5),
    p(off * 13, fanY, fanS, off * 6),
    p(off * 13.5, fanY - 0.5, fanS, off * 6.4),
    gone,
    gone,
    gone,
    gone,
    gone,
  ]
}

if (import.meta.env.DEV) {
  const n = STOPS.length
  if (leadTrack('desktop').length !== n || otherTrack('mobile', 0).length !== n) {
    throw new Error('poses.ts: cada trilha precisa de uma pose por parada de STOPS')
  }
}
