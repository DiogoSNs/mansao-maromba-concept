import { useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { WristbandStrip } from '../components/ui/WristbandStrip'

const LINE_1 = 'MANSÃO MAROMBA • EM PLENO 2026 • O SHAPE FALA • A NOITE É NOSSA •'
const LINE_2 = 'WHISKY + COMBO • WHISKY DOUBLE DARKNESS • WHISKY COLORS BERRY • WHISKY MAÇÃ VERDE • WHISKY TIGRINHO • GRAY MAGO LOKO •'

const PRINT = 'font-display py-3 text-[2.5rem] leading-none tracking-[0.02em] sm:text-[3.5rem] md:py-4 md:text-[5.25rem]'

/**
 * Duas pulseiras cruzadas correndo em sentidos opostos.
 * A velocidade do scroll (o Lenis move a janela) acelera as duas e inverte o sentido ao subir.
 */
export function Marquee() {
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [-1600, 0, 1600], [-4, 0, 4], { clamp: false })

  return (
    <section aria-label="Manifesto" className="relative z-20 h-[19rem] sm:h-[23rem] md:h-[30rem]">
      <p className="sr-only">{LINE_1}</p>
      <p className="sr-only">{LINE_2}</p>

      <WristbandStrip
        text={LINE_1}
        color="var(--color-fg)"
        angle={-4}
        drift={-1.1}
        velocity={factor}
        className="top-[24%] z-10"
        printClassName={PRINT}
      />
      <WristbandStrip
        text={LINE_2}
        color="var(--color-surface)"
        ink="var(--accent)"
        angle={3}
        drift={0.9}
        velocity={factor}
        className="top-[54%] z-0 border-y border-line"
        printClassName={`${PRINT} transition-colors duration-700`}
      />
    </section>
  )
}
