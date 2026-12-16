import type { CSSProperties, ReactNode } from 'react'

interface WristbandStripProps {
  /** Texto impresso; é repetido até cobrir a faixa inteira. */
  text: string
  /** Cor da pulseira (fundo). */
  color?: string
  /** Cor da impressão. */
  ink?: string
  /** Inclinação em graus. */
  angle?: number
  /** Classes de tamanho da impressão (fonte/altura). */
  printClassName?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/**
 * Pulseira de acesso: fita chapada com picote nas bordas e impressão repetida.
 * Vaza dos dois lados da tela de propósito; o container raiz usa overflow-x: clip.
 * A impressão é decorativa: quem usa o componente expõe o texto real para leitores de tela.
 */
export function WristbandStrip({
  text,
  color = 'var(--accent)',
  ink = 'var(--color-ink)',
  angle = -7,
  printClassName = 'py-4 text-sm font-bold sm:text-lg',
  className = '',
  style,
}: WristbandStripProps) {
  const repeats = Array.from({ length: 6 })
  return (
    <div
      aria-hidden="true"
      className={`perforated pointer-events-none absolute left-1/2 w-[180vw] -translate-x-1/2 shadow-[0_24px_48px_rgb(0_0_0/0.55)] ${className}`}
      style={{ background: color, color: ink, rotate: `${angle}deg`, ...style }}
    >
      <p className={`data flex whitespace-nowrap ${printClassName}`}>
        {repeats.map((_, i) => (
          <span key={i} className="shrink-0 pr-[0.9em]">
            {text}
          </span>
        ))}
      </p>
    </div>
  )
}
