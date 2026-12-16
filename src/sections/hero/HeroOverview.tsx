import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { EDITIONS } from '../../data/flavors'
import { useEdition } from '../../state/edition-context'
import { ORBIT } from './orbit-layout'

/** Estado inicial ("O de sempre"): MANSÃO MAROMBA com as 6 garrafas em órbita. */
export function HeroOverview() {
  const { select } = useEdition()

  return (
    <>
      {EDITIONS.map((edition) => {
        const slot = ORBIT[edition.id]
        const vars = {
          '--x': `${slot.mobile.x}%`,
          '--y': `${slot.mobile.y}%`,
          '--h': `${slot.mobile.h}%`,
          '--xd': `${slot.desktop.x}%`,
          '--yd': `${slot.desktop.y}%`,
          '--hd': `${slot.desktop.h}%`,
          '--r': `${slot.r}deg`,
        } as CSSProperties
        return (
          // Atalho de mouse/toque; o controle acessível é a barra de edições.
          <div
            key={edition.id}
            aria-hidden="true"
            onClick={() => select(edition.id)}
            className={`absolute top-(--y) left-(--x) h-(--h) -translate-x-1/2 -translate-y-1/2 rotate-(--r) cursor-pointer transition-[scale] duration-300 ease-out hover:scale-105 md:top-(--yd) md:left-(--xd) md:h-(--hd) ${
              slot.layer === 'front' ? 'z-20' : 'z-0'
            }`}
            style={vars}
          >
            <BottleVisual
              edition={edition}
              decorative
              className="h-full drop-shadow-[0_28px_32px_rgb(0_0_0/0.75)]"
            />
          </div>
        )
      })}

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4">
        <h1 className="text-center font-display text-[clamp(4.75rem,25.5vw,15.5rem)] leading-[0.84] tracking-[-0.005em] uppercase">
          <span className="block">Mansão</span>
          <span className="block">Maromba</span>
        </h1>
        <p className="mt-5 max-w-[19rem] text-center text-[0.9375rem] leading-snug text-fg/90 md:absolute md:bottom-8 md:left-10 md:mt-0 md:text-left md:text-base">
          A estética da madrugada em cada edição.
        </p>
      </div>

      <dl className="pointer-events-none absolute top-8 left-10 z-30 hidden text-muted md:block">
        <dt className="sr-only">Linha</dt>
        <dd className="data text-xs text-fg">06 edições</dd>
        <dd className="label mt-1">Combo de 1L</dd>
      </dl>
      <dl className="pointer-events-none absolute top-8 right-10 z-30 hidden text-right text-muted md:block">
        <dt className="sr-only">Classificação</dt>
        <dd className="data text-xs text-fg">+18</dd>
        <dd className="label mt-1">A noite é nossa</dd>
      </dl>
      <p className="label pointer-events-none absolute right-10 bottom-8 z-30 hidden items-center gap-2 text-muted md:flex">
        Escolha uma edição
        <ArrowDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
      </p>
    </>
  )
}
