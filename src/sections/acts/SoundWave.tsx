import type { CSSProperties } from 'react'

const BARS = 46

/** Alturas e ritmos fixos (determinísticos): a onda é a mesma a cada visita. */
const SHAPE = Array.from({ length: BARS }, (_, i) => {
  const t = i / (BARS - 1)
  const envelope = 0.35 + 0.65 * Math.sin(t * Math.PI) ** 0.7
  const jitter = 0.55 + 0.45 * Math.abs(Math.sin(i * 12.9898) * Math.cos(i * 4.1414))
  return {
    h: Math.max(0.18, envelope * jitter),
    d: `${0.42 + ((i * 37) % 23) / 40}s`,
    dl: `${-((i * 53) % 19) / 20}s`,
  }
})

/**
 * Micro-visualizador de ritmo: barras em scaleY (só compositor).
 * As primeiras barras tocam na cor da edição; para quando o ato sai de cena.
 */
export function SoundWave({ playing, className = '' }: { playing: boolean; className?: string }) {
  return (
    <div data-playing={playing} aria-hidden="true" className={`flex items-center gap-[3px] ${className}`}>
      {SHAPE.map((bar, i) => (
        <span
          key={i}
          className="flex h-full flex-1 items-center"
          style={{ '--d': bar.d, '--dl': bar.dl } as CSSProperties}
        >
          <span
            className={`wave-bar block w-full rounded-full ${i < BARS * 0.38 ? 'bg-(--accent)' : 'bg-fg/30'}`}
            style={{ height: `${bar.h * 100}%` }}
          />
        </span>
      ))}
    </div>
  )
}
