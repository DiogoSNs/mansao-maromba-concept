import { useRef } from 'react'
import { useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { CLOCK_AT, CLOCK_MINUTES } from './acts-data'

const format = (minutes: number) => {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

/**
 * Relógio da noite: rola continuamente com o scroll (22:50h → 01:30h → 05:15h, passando
 * da meia-noite). Escreve direto no DOM, sem re-render por quadro; cada dígito tem
 * largura fixa para o Anton não dançar enquanto os números mudam. O "h" é fixo e sempre
 * minúsculo (normal-case, mesmo se o container vier com uppercase).
 */
export function NightClock({ progress, className = '' }: { progress: MotionValue<number>; className?: string }) {
  const minutes = useTransform(progress, CLOCK_AT, CLOCK_MINUTES)
  const digits = useRef<(HTMLSpanElement | null)[]>([])
  const initial = format(minutes.get())

  useMotionValueEvent(minutes, 'change', (v) => {
    const text = format(v)
    for (let i = 0; i < text.length; i++) {
      const el = digits.current[i]
      if (el && el.textContent !== text[i]) el.textContent = text[i]
    }
  })

  return (
    <p className={`font-display leading-[0.82] text-fg ${className}`} aria-hidden="true">
      {initial.split('').map((ch, i) => (
        <span
          key={i}
          ref={(el) => {
            digits.current[i] = el
          }}
          className={`inline-block text-center ${ch === ':' ? 'w-[0.26em]' : 'w-[0.52em]'}`}
        >
          {ch}
        </span>
      ))}
      <span className="normal-case">h</span>
    </p>
  )
}
