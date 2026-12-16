import { useRef, type CSSProperties } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  wrap,
  type HTMLMotionProps,
  type MotionValue,
} from 'framer-motion'

const COPIES = 4

interface WristbandStripProps extends Omit<HTMLMotionProps<'div'>, 'children' | 'style'> {
  /** Texto impresso; é repetido até cobrir a faixa inteira. */
  text: string
  /** Cor da pulseira (fundo). */
  color?: string
  /** Cor da impressão. */
  ink?: string
  /** Inclinação em graus. */
  angle?: number
  /** Velocidade da impressão em % da largura impressa por segundo; sinal = sentido. 0 = parada. */
  drift?: number
  /** Fator de velocidade do scroll (opcional): acelera e inverte o sentido junto com a rolagem. */
  velocity?: MotionValue<number>
  /** Classes de tamanho da impressão (fonte/altura). */
  printClassName?: string
  className?: string
  style?: CSSProperties
}

/**
 * Pulseira de acesso: fita chapada com picote nas bordas e impressão repetida que corre.
 * Vaza dos dois lados da tela de propósito; o container raiz usa overflow-x: clip.
 * A impressão é decorativa: quem usa o componente expõe o texto real para leitores de tela.
 */
export function WristbandStrip({
  text,
  color = 'var(--accent)',
  ink = 'var(--color-ink)',
  angle = -7,
  drift = 0,
  velocity,
  printClassName = 'py-4 text-sm font-bold sm:text-lg',
  className = '',
  style,
  ...motionProps
}: WristbandStripProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '15% 0px' })
  const base = useMotionValue(0)
  const direction = useRef(drift >= 0 ? 1 : -1)
  // Uma cópia = 100/COPIES % da largura da impressão: o laço fecha sem emenda.
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce || drift === 0 || !inView) return
    const factor = velocity?.get() ?? 0
    // Rolar para cima inverte o sentido; rolar rápido acelera.
    if (factor < 0) direction.current = drift >= 0 ? -1 : 1
    else if (factor > 0) direction.current = drift >= 0 ? 1 : -1
    const step = direction.current * Math.abs(drift) * (delta / 1000)
    base.set(base.get() + step * (1 + Math.abs(factor)))
  })

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`perforated pointer-events-none absolute left-1/2 w-[180vw] -translate-x-1/2 overflow-hidden shadow-[0_24px_48px_rgb(0_0_0/0.55)] ${className}`}
      style={{ background: color, color: ink, rotate: angle, ...style }}
      {...motionProps}
    >
      <motion.p className={`data flex w-max whitespace-nowrap will-change-transform ${printClassName}`} style={{ x }}>
        {Array.from({ length: COPIES }, (_, i) => (
          <span key={i} className="shrink-0 pr-[0.9em]">
            {text}
          </span>
        ))}
      </motion.p>
    </motion.div>
  )
}
