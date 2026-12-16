import type { CSSProperties } from 'react'
import { LayoutGrid } from 'lucide-react'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { WristbandStrip } from '../../components/ui/WristbandStrip'
import { serial, serialOfTotal, type Edition } from '../../data/flavors'

interface HeroFocusProps {
  edition: Edition
  onBack: () => void
}

/** Modo destaque ("Pulseira da noite"): uma garrafa, a pulseira da cor dela e o contador. */
export function HeroFocus({ edition, onBack }: HeroFocusProps) {
  const [line1, line2] = edition.displayLines
  // O cedilha do Anton desce ~0.5em abaixo da linha de base: uma linha de cima com Ç
  // ganha respiro próprio (e o título encolhe um pouco para caber na mesma altura).
  const cedilla = /ç/i.test(line1)
  const chars = Math.max(line1.length, line2.length, cedilla ? 6 : 0)
  const print = `Mansão Maromba • Nº ${serial(edition)} • ${edition.name} • ${edition.spec} • A noite é nossa •`

  return (
    <>
      {/* Título gigante: tamanho ajustado pela linha mais longa */}
      <div className="pointer-events-none absolute inset-x-0 top-[34%] z-0 -translate-y-1/2 px-3 md:top-1/2">
        <h1
          className="text-center font-display leading-[0.96] tracking-[-0.005em] uppercase"
          style={
            {
              '--chars': chars,
              fontSize: 'min(15rem, calc(94vw / (var(--chars) * 0.56)), 30svh)',
            } as CSSProperties
          }
        >
          <span className="sr-only">{edition.name}</span>
          <span aria-hidden="true" className="block" style={cedilla ? { paddingBottom: '0.42em' } : undefined}>
            {line1}
          </span>
          <span aria-hidden="true" className="block text-(--accent)">
            {line2}
          </span>
        </h1>
      </div>

      {/* A pulseira atravessa o palco por trás da garrafa */}
      <WristbandStrip
        text={print}
        className="top-[62%] z-10 md:top-[57%]"
        printClassName="py-3.5 text-[0.8125rem] font-bold sm:py-4 sm:text-base md:py-5 md:text-xl"
      />

      <BottleVisual
        key={edition.id}
        edition={edition}
        banded
        className="absolute top-[57%] left-1/2 z-20 h-[56%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_40px_48px_rgb(0_0_0/0.8)] md:top-1/2 md:h-[88%]"
      />

      {/* Cantos */}
      <div className="absolute top-4 left-4 z-30 md:top-8 md:left-10">
        <p className="data text-sm font-bold text-fg md:text-base">{serialOfTotal(edition)}</p>
        <p className="label mt-1 hidden text-muted md:block">{edition.name}</p>
      </div>

      <div className="data absolute top-8 right-10 z-30 hidden text-right text-xs leading-relaxed text-muted md:block">
        <p className="text-fg">{edition.spec}</p>
        <p className="mt-1">+18</p>
      </div>

      <div className="absolute inset-x-4 bottom-3 z-30 md:inset-x-auto md:bottom-8 md:left-10 md:max-w-[20rem]">
        <p className="text-base leading-snug font-medium text-fg md:text-xl">{edition.tagline}</p>
        <p className="mt-1.5 text-sm text-muted">A estética da madrugada em cada edição.</p>
      </div>

      <button
        type="button"
        onClick={onBack}
        aria-label="Voltar à visão geral com todas as edições"
        className="label group absolute top-3 right-4 z-30 inline-flex h-10 cursor-pointer items-center gap-2 border border-line bg-ink/60 px-3 text-muted transition-colors hover:border-fg/30 hover:text-fg md:top-auto md:right-10 md:bottom-8"
      >
        <LayoutGrid className="size-3.5 transition-colors group-hover:text-(--accent)" strokeWidth={2} aria-hidden="true" />
        <span className="hidden sm:inline">Todas as edições</span>
        <span className="sm:hidden">Todas</span>
      </button>
    </>
  )
}
