import type { CSSProperties } from 'react'
import { motion, useTransform, type MotionValue } from 'framer-motion'
import { Ufo } from '../../components/cosmos/Ufo'
import { EASE_OUT } from '../../lib/motion'

interface HeroCosmosProps {
  /** Ponteiro suavizado, -1 a 1. */
  px: MotionValue<number>
  py: MotionValue<number>
  /** Progresso do hero saindo da tela, 0 a 1. */
  scroll: MotionValue<number>
  /** Modo destaque (uma edição aberta no centro): recolhe UFO e acende leve brilho na cor do sabor. */
  focused?: boolean
}

/**
 * Cenário cósmico do Hero sobre o Canvas 2D de estrelas do CosmicBackground (de trás para frente):
 * 1. Chapa pré-renderizada (/cosmos/hero-planet-space.webp) em mix-blend-mode: normal com
 *    mask-image elíptica suave fundindo topo, laterais (inclusive 21:9) e rodapé ao #050505.
 *    Controlada por --hero-plate-scale e --hero-plate-y para ajuste fino de enquadramento.
 * 2. Reatividade sutil à edição (--glow/--accent) em mix-blend-mode: screen, ativa no modo destaque.
 * 3. UFO separado (/cosmos/ufo.webp) ancorado ao container aspect-video do planeta para manter
 *    encaixe exato sobre a borda superior esquerda ciano em 16:9, 21:9 ultrawide e mobile.
 * 4. Asteroides de primeiro plano (/cosmos/asteroid-1.webp e asteroid-2.webp), ocultos < 768px.
 *
 * Anima apenas transform e opacity (60fps, respeita prefers-reduced-motion).
 */
export function HeroCosmos({ px, py, scroll, focused = false }: HeroCosmosProps) {
  // Chapa principal: parallax sutil no mouse + saída suave ao rolar para #atos
  const plateX = useTransform(px, (v) => v * -10)
  const plateY = useTransform(() => py.get() * -7 + scroll.get() * 110)
  const stageOpacity = useTransform(scroll, [0, 0.55, 0.96], [1, 0.65, 0])

  // UFO ancorado ao container do planeta: delta de parallax para ficar levemente mais rápido que o planeta
  const ufoDeltaX = useTransform(px, (v) => v * -16)
  const ufoDeltaY = useTransform(() => py.get() * -9 - scroll.get() * 190)

  // Asteroides de primeiro plano nas extremidades: parallax mais rápido
  const astTopLeftX = useTransform(px, (v) => v * -46)
  const astTopLeftY = useTransform(() => py.get() * -28 - scroll.get() * 185)

  const astBottomRightX = useTransform(px, (v) => v * -56)
  const astBottomRightY = useTransform(() => py.get() * -34 - scroll.get() * 235)

  const plateVars = {
    '--hero-plate-scale': '1',
    '--hero-plate-y': '-2%',
  } as CSSProperties

  return (
    <motion.div
      aria-hidden="true"
      style={{ ...plateVars, opacity: stageOpacity }}
      className="glow-shift pointer-events-none absolute inset-0 overflow-clip"
    >
      {/* Container da chapa + UFO ancorado: dimensionado pela altura (aspect-video, max-w-none)
          para nunca ampliar demais nem cortar o anel em monitores 21:9 ultrawide. */}
      <motion.div
        style={{ x: plateX, y: plateY }}
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.35, ease: EASE_OUT }}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <div
          className="relative aspect-video h-[76svh] max-w-none sm:h-[86svh] wide:h-[106svh]"
          style={{
            transform: 'translate3d(0, var(--hero-plate-y), 0) scale(var(--hero-plate-scale))',
          }}
        >
          {/* 1. Chapa do planeta + anel + espaço: mix-blend-mode: normal (estrelas não vazam pelo planeta) */}
          <motion.div
            animate={focused ? { opacity: 0.78, scale: 1.04 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
            className="h-full w-full will-change-transform"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 90% 86% at 50% 49%, #000 66%, rgb(0 0 0 / 0.72) 82%, transparent 99%)',
              maskImage:
                'radial-gradient(ellipse 90% 86% at 50% 49%, #000 66%, rgb(0 0 0 / 0.72) 82%, transparent 99%)',
            }}
          >
            <img
              src="/cosmos/hero-planet-space.webp"
              alt=""
              width={1920}
              height={1080}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="block h-full w-full object-contain mix-blend-normal select-none"
            />
          </motion.div>

          {/* 2. Reatividade sutil à edição (--glow/--accent): imperceptível na visão geral, suave no destaque */}
          <motion.div
            animate={{ opacity: focused ? 1 : 0 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{
              background: [
                'radial-gradient(38% 42% at 50% 50%, color-mix(in oklab, var(--glow) 22%, transparent), color-mix(in oklab, var(--glow) 7%, transparent) 54%, transparent 78%)',
                'radial-gradient(44% 26% at 50% 76%, color-mix(in oklab, var(--glow) 20%, transparent), transparent 72%)',
              ].join(', '),
            }}
          />

          {/* 3. UFO separado ancorado à borda superior esquerda ciano do planeta (funciona em 16:9, 21:9 e mobile) */}
          <motion.div
            style={{ x: ufoDeltaX, y: ufoDeltaY }}
            className="absolute top-[5%] left-[44.5%] w-[9.2%] will-change-transform wide:top-[11%] wide:left-[31.5%] wide:w-[9.6%]"
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.94 }}
              animate={
                focused
                  ? { opacity: 0.16, x: -24, y: -20, scale: 0.88 }
                  : { opacity: 0.94, x: 0, y: 0, scale: 1 }
              }
              transition={{ duration: 0.85, ease: EASE_OUT }}
              className="relative will-change-transform"
            >
              {/* Integração suave do feixe com o brilho ciano da borda superior esquerda do planeta */}
              <div
                className="pointer-events-none absolute top-[64%] left-[12%] h-[112%] w-[112%] mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(closest-side at 50% 44%, rgb(115 220 255 / 0.15), rgb(75 170 255 / 0.04) 55%, transparent 82%)',
                }}
              />
              <Ufo className="relative z-[1]" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* 4. Asteroides separados de primeiro plano nas extremidades (ocultos no mobile < 768px) */}
      <motion.div
        animate={{ opacity: focused ? 0.28 : 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="hidden md:block"
      >
        {/* Esquerda superior: leve blur de profundidade */}
        <motion.div
          style={{ x: astTopLeftX, y: astTopLeftY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.82, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.2, ease: EASE_OUT }}
          className="absolute top-[25%] left-[9%] w-[min(5.6vw,4.4rem)] will-change-transform"
        >
          <img
            src="/cosmos/asteroid-1.webp"
            alt=""
            width={400}
            height={359}
            decoding="async"
            draggable={false}
            className="block h-auto w-full -rotate-12 blur-[1.6px] select-none"
          />
        </motion.div>

        {/* Direita inferior: primeiro plano nítido */}
        <motion.div
          style={{ x: astBottomRightX, y: astBottomRightY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.95, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.3, ease: EASE_OUT }}
          className="absolute right-[15%] bottom-[15%] w-[min(7vw,5.5rem)] will-change-transform"
        >
          <img
            src="/cosmos/asteroid-2.webp"
            alt=""
            width={460}
            height={417}
            decoding="async"
            draggable={false}
            className="block h-auto w-full rotate-6 drop-shadow-[0_18px_24px_rgb(0_0_0/0.8)] select-none"
          />
        </motion.div>
      </motion.div>

      {/* Degradê suave no rodapé dissolvendo no #050505 para os cards 001–006 lerem limpos */}
      <div className="absolute inset-x-0 bottom-0 h-[36%] bg-linear-to-t from-ink via-ink/60 to-transparent" />
    </motion.div>
  )
}
