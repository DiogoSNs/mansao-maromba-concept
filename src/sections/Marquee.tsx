import { WristbandStrip } from '../components/ui/WristbandStrip'

const LINE_1 = 'MANSÃO MAROMBA • EM PLENO 2026 • O SHAPE FALA • A NOITE É NOSSA •'
const LINE_2 = 'WHISKY + COMBO • WHISKY DOUBLE DARKNESS • WHISKY COLORS BERRY • WHISKY MAÇÃ VERDE • WHISKY TIGRINHO • GRAY MAGO LOKO •'

/** Duas pulseiras cruzadas com tipografia cinética (o movimento entra na Fase 2). */
export function Marquee() {
  return (
    <section aria-label="Manifesto" className="relative h-[19rem] sm:h-[23rem] md:h-[30rem]">
      <p className="sr-only">{LINE_1}</p>
      <p className="sr-only">{LINE_2}</p>

      <WristbandStrip
        text={LINE_1}
        color="var(--color-fg)"
        angle={-4}
        className="top-[24%] z-10"
        printClassName="font-display py-3 text-[2.5rem] leading-none tracking-[0.02em] sm:text-[3.5rem] md:py-4 md:text-[5.25rem]"
      />
      <WristbandStrip
        text={LINE_2}
        color="var(--color-surface)"
        ink="var(--accent)"
        angle={3}
        className="top-[54%] z-0 border-y border-line"
        printClassName="font-display py-3 text-[2.5rem] leading-none tracking-[0.02em] sm:text-[3.5rem] md:py-4 md:text-[5.25rem]"
      />
    </section>
  )
}
