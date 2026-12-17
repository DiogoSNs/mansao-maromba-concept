/**
 * Roteiro dos 3 atos. Todo o palco é dirigido por um único progresso de scroll (0 a 1),
 * medido de "seção entrando pela base da tela" até "fim da seção na base da tela".
 * Com a seção de 420svh, o sticky trava em p ≈ 0.24; antes disso é a entrada.
 */

export interface Act {
  n: '01' | '02' | '03'
  title: string
  text: string
  /** HH:MM; nos atos o relógio acrescenta o "h" minúsculo (22:50h). */
  time: string
  /** Minutos desde 00:00 do primeiro dia (passa da meia-noite sem dar a volta). */
  minutes: number
  /** Tipografia gigante de fundo, em duas linhas. */
  lines: readonly [string, string]
}

export const ACTS: readonly Act[] = [
  {
    n: '01',
    title: 'Só uma hoje?',
    text: 'Do treino pesado à resenha que virou movimento nacional.',
    time: '22:50',
    minutes: 22 * 60 + 50,
    lines: ['Treino pesado', 'Resenha real'],
  },
  {
    n: '02',
    title: 'Mais uma?',
    text: 'Som alto, luz baixa e identidade que não se encaixa.',
    time: '01:30',
    minutes: 24 * 60 + 90,
    lines: ['Som alto', 'Luz baixa'],
  },
  {
    n: '03',
    title: 'A saideira!',
    text: 'Garrafa na mão, talvez eu perdi a noção.',
    time: '05:15',
    minutes: 24 * 60 + 315,
    lines: ['Copo cheio,', 'Rolê sem freio.'],
  },
]

/** Onde cada ato está inteiramente composto (navegação e modo estático). */
export const ACT_FOCUS = [0.41, 0.62, 0.87] as const

/** Janela de cada ato: [entra, cheio, começa a sair, saiu]. */
export const ACT_WINDOWS: readonly (readonly [number, number, number, number])[] = [
  [0.14, 0.24, 0.46, 0.5],
  [0.5, 0.55, 0.7, 0.745],
  [0.745, 0.79, 1.5, 1.6],
]

export const actIndexAt = (p: number) => (p < 0.5 ? 0 : p < 0.745 ? 1 : 2)

/** Paradas de pose (ver poses.ts): entrada, formação, diagonal, macro. */
export const STOPS = [0, 0.1, 0.24, 0.36, 0.46, 0.54, 0.7, 0.78, 0.94, 1] as const

/** Relógio: segura no horário de cada ato e rola entre eles. */
export const CLOCK_AT = [0, 0.44, 0.54, 0.7, 0.79, 1]
export const CLOCK_MINUTES = [ACTS[0].minutes, ACTS[0].minutes, ACTS[1].minutes, ACTS[1].minutes, ACTS[2].minutes, ACTS[2].minutes]
