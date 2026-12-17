import { useEffect, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'
import { useMediaQuery } from '../../lib/use-media-query'
import { useEdition } from '../../state/edition-context'

/** O que conta como "clicável" para o cursor mudar de forma. */
const INTERACTIVE = [
  'a[href]',
  'button:not(:disabled)',
  '[role="button"]',
  'label[for]',
  'select',
  'summary',
  '.cursor-pointer',
].join(',')

/** Cor do contorno sem edição escolhida. */
const IDLE_COLOR = '#FFFFFF'

/** Seta: ponta em (0,0) = ponto exato do clique. */
const ARROW = 'M 0 0 L 0 22 L 6.5 15.5 L 16 15.5 Z'

/**
 * Mão apontando, silhueta fechada (para o miolo escuro preencher inteiro), no grid de 24
 * com as curvas do ícone Pointer do Lucide. Ponta do indicador em (8,2).
 */
const HAND =
  'M 6 14 V 4 A 2 2 0 0 1 10 4 V 9 A 2 2 0 0 1 14 9 V 10 A 2 2 0 0 1 18 10 V 11 A 2 2 0 0 1 22 11 V 14 A 8 8 0 0 1 14 22 H 12 C 9.2 22 7.5 21.14 6.01 19.66 L 2.41 16.06 A 2 2 0 0 1 5.24 13.24 Z'
/** Vincos entre os dedos. */
const HAND_SEAMS = 'M 10 9 V 12 M 14 10 V 12.5 M 18 11 V 13'

type Mode = 'idle' | 'link'

/**
 * Cursor da página: seta de contorno grosso e luminoso com miolo escuro, na cor da edição
 * ativa (branco na visão geral). Sobre algo clicável vira uma mão apontando no mesmo
 * traço (troca por opacity/scale); ao pressionar, encolhe. Só com mouse/trackpad.
 * A posição segue o ponteiro sem atraso (precisão de clique); só transform e opacity animam.
 */
export function CustomCursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine)')
  const { active } = useEdition()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const [mode, setMode] = useState<Mode>('idle')
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null
      setMode(target?.closest(INTERACTIVE) ? 'link' : 'idle')
    }
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('mouseout', onOut)
    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseout', onOut)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  const link = mode === 'link'
  const color = active?.accent ?? IDLE_COLOR
  // Brilho colado ao contorno: drop-shadow curto + halo suave (estático; a cor troca com a edição)
  const glow = `drop-shadow(0 0 1.5px color-mix(in srgb, ${color} 85%, transparent)) drop-shadow(0 0 5px color-mix(in srgb, ${color} 45%, transparent))`
  const swap = { type: 'spring', stiffness: 520, damping: 32 } as const

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        {/* Seta: a ponta (0,0) do desenho cai exatamente no ponteiro */}
        <motion.svg
          width="44"
          height="44"
          viewBox="-14 -14 44 44"
          className="absolute -top-[14px] -left-[14px] overflow-visible"
          style={{ filter: glow, transformOrigin: '14px 14px' }}
          initial={false}
          animate={{ opacity: link ? 0 : 1, scale: link ? 0.6 : pressed ? 0.84 : 1 }}
          transition={swap}
        >
          <path
            d={ARROW}
            fill="rgb(5 5 5 / 0.88)"
            stroke={color}
            strokeWidth={2.6}
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ transition: 'stroke 0.6s ease' }}
          />
        </motion.svg>

        {/* Mão apontando (clicável): a ponta do indicador (8,2 no ícone 24px) cai no ponteiro */}
        <motion.div
          className="absolute -top-[2.6px] -left-[8.7px] size-[26px]"
          style={{ filter: glow, transformOrigin: '8.7px 2.6px' }}
          initial={false}
          animate={{ opacity: link ? 1 : 0, scale: link ? (pressed ? 0.86 : 1) : 0.6 }}
          transition={swap}
        >
          <svg viewBox="0 0 24 24" className="size-full overflow-visible">
            <g
              stroke={color}
              strokeWidth={2.1}
              strokeLinejoin="round"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.6s ease' }}
            >
              <path d={HAND} fill="rgb(5 5 5 / 0.88)" />
              <path d={HAND_SEAMS} fill="none" />
            </g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  )
}
