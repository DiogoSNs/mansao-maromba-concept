import { useRef, type KeyboardEvent } from 'react'
import { motion, useTransform, type MotionValue } from 'framer-motion'
import { ACT_FOCUS, ACTS } from './acts-data'

interface ProgressRailProps {
  progress: MotionValue<number>
  act: number
  onJump: (index: number) => void
  orientation: 'vertical' | 'horizontal'
}

const PREV_KEYS = new Set(['ArrowUp', 'ArrowLeft'])
const NEXT_KEYS = new Set(['ArrowDown', 'ArrowRight'])

/**
 * Trilho de capítulos: linha fina, trecho percorrido e um ponto com brilho na cor da
 * edição que pousa em cada número quando o ato está composto.
 * Teclado: Tab entra; setas, Home e End levam ao ato vizinho (foco e rolagem juntos).
 */
export function ProgressRail({ progress, act, onJump, orientation }: ProgressRailProps) {
  const fill = useTransform(progress, [0.24, ACT_FOCUS[0], ACT_FOCUS[1], ACT_FOCUS[2], 1], [0, 0, 0.5, 1, 1])
  const travel = useTransform(fill, (v) => `${v * 100}%`)
  const vertical = orientation === 'vertical'
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent<HTMLOListElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const from = buttons.current.findIndex((b) => b === document.activeElement)
    if (from < 0) return
    const last = ACTS.length - 1
    let to: number
    if (PREV_KEYS.has(e.key)) to = Math.max(0, from - 1)
    else if (NEXT_KEYS.has(e.key)) to = Math.min(last, from + 1)
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = last
    else return
    // Também impede a rolagem nativa da seta e a troca de edição global.
    e.preventDefault()
    if (to === from) return
    buttons.current[to]?.focus({ preventScroll: true })
    onJump(to)
  }

  // Ponto que viaja pelo trilho, com brilho na cor da edição.
  const traveler = (
    <motion.div
      style={vertical ? { y: travel } : { x: travel }}
      className={`will-change-transform ${vertical ? 'absolute inset-x-0 top-0 h-full' : 'absolute inset-y-0 left-0 w-full'}`}
    >
      <span className="absolute top-0 left-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--accent) transition-colors duration-700" />
      <span className="absolute top-0 left-0 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--accent) opacity-30 blur-md transition-colors duration-700" />
    </motion.div>
  )
  const filled = (
    <motion.div
      style={vertical ? { scaleY: fill } : { scaleX: fill }}
      className={`absolute inset-0 bg-(--accent) transition-colors duration-700 will-change-transform ${vertical ? 'origin-top' : 'origin-left'}`}
    />
  )

  return (
    <nav aria-label="Capítulos da noite" className={vertical ? 'relative h-full' : 'relative w-full'}>
      {/* Vertical (desktop): a linha corre ao lado dos números. */}
      {vertical && (
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-fg/12">
          {filled}
          {traveler}
        </div>
      )}

      <ol
        onKeyDown={onKeyDown}
        className={vertical ? 'relative flex h-full flex-col justify-between' : 'relative flex items-center justify-between'}
      >
        {ACTS.map((a, i) => {
          const current = i === act
          return (
            <li key={a.n} className={vertical ? '-my-2.5' : undefined}>
              <button
                ref={(el) => {
                  buttons.current[i] = el
                }}
                type="button"
                onClick={() => onJump(i)}
                aria-current={current ? 'step' : undefined}
                aria-label={`Ato ${a.n}: ${a.title}`}
                className={`data group flex cursor-pointer items-center text-xs transition-colors duration-300 ${
                  vertical ? 'h-5 pl-5' : 'h-6 w-16 justify-center'
                } ${current ? 'text-(--accent)' : 'text-muted hover:text-fg'}`}
              >
                <span aria-hidden="true" className={`transition-opacity duration-300 ${current ? 'opacity-100' : 'opacity-0'}`}>
                  [&nbsp;
                </span>
                {a.n}
                <span aria-hidden="true" className={`transition-opacity duration-300 ${current ? 'opacity-100' : 'opacity-0'}`}>
                  &nbsp;]
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      {/* Horizontal (celular): trilho abaixo dos números, do centro do primeiro ao centro do
          último (botões de w-16: meia largura = inset-x-8). Nada passa por trás do texto, então
          os números dispensam caixa de fundo; cada marco acende quando o trilho o alcança. */}
      {!vertical && (
        <div aria-hidden="true" className="relative mx-8 mt-1 h-px bg-fg/12">
          {filled}
          {ACTS.map((a, i) => (
            <span
              key={a.n}
              className={`absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500 ${
                i <= act ? 'bg-(--accent)' : 'bg-fg/30'
              }`}
              style={{ left: `${(i / (ACTS.length - 1)) * 100}%` }}
            />
          ))}
          {traveler}
        </div>
      )}
    </nav>
  )
}
