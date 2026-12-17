import { motion, useTransform, type MotionValue } from 'framer-motion'
import { Planet } from '../../components/cosmos/Planet'
import { Ufo } from '../../components/cosmos/Ufo'

interface HeroCosmosProps {
  /** Ponteiro suavizado, -1 a 1. */
  px: MotionValue<number>
  py: MotionValue<number>
  /** Progresso do hero saindo da tela, 0 a 1. */
  scroll: MotionValue<number>
}

/**
 * Camadas DOM do palco do hero, por cima do canvas: planeta eclipsado atrás do título
 * e a nave com feixe no alto. Cada camada tem profundidade própria no parallax.
 */
export function HeroCosmos({ px, py, scroll }: HeroCosmosProps) {
  const planetX = useTransform(px, (v) => v * -12)
  const planetY = useTransform(() => py.get() * -9 + scroll.get() * 160)
  const ufoX = useTransform(px, (v) => v * -30)
  const ufoY = useTransform(() => py.get() * -16 - scroll.get() * 90)

  return (
    <div aria-hidden="true" className="glow-shift pointer-events-none absolute inset-0 overflow-clip">
      <motion.div
        style={{ x: planetX, y: planetY }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-[42%] left-1/2 w-[min(108vw,54svh)] -translate-x-1/2 -translate-y-1/2 will-change-transform wide:top-[49%] wide:w-[min(40vw,70svh)]"
      >
        <Planet />
      </motion.div>

      <motion.div
        style={{ x: ufoX, y: ufoY }}
        className="absolute top-[10%] left-[37%] w-[26vw] will-change-transform wide:top-[10%] wide:left-[31%] wide:w-[min(10.5vw,11rem)]"
      >
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Ufo />
        </motion.div>
      </motion.div>

      {/* Chão do palco escurece para os cards lerem limpos */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-linear-to-t from-ink via-ink/60 to-transparent" />
    </div>
  )
}
