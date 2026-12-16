import type { CSSProperties } from 'react'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { EDITIONS, serial } from '../../data/flavors'
import { useEdition } from '../../state/edition-context'
import { editionCardId } from './ids'

/**
 * Barra fixa de 6 cards na base do hero, igual nos dois estados.
 * Clicar no card ativo volta para a visão geral.
 */
export function EditionBar() {
  const { activeId, toggle } = useEdition()

  return (
    <div role="group" aria-label="Edições" className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
      {EDITIONS.map((edition) => {
        const isActive = activeId === edition.id
        const isDimmed = activeId !== null && !isActive
        return (
          <button
            key={edition.id}
            id={editionCardId(edition.id)}
            type="button"
            aria-pressed={isActive}
            onClick={() => toggle(edition.id)}
            style={{ '--accent': edition.accent } as CSSProperties}
            className={`group relative flex h-[3.75rem] cursor-pointer flex-col justify-between overflow-hidden border px-2.5 pt-2 pb-3 text-left transition-colors duration-200 sm:px-3 md:h-[5.75rem] md:px-3.5 md:pt-3 md:pb-4 ${
              isActive
                ? 'border-(--accent)/45 bg-[color-mix(in_oklab,var(--accent)_13%,var(--color-surface))]'
                : 'border-line bg-surface hover:bg-surface-raised'
            }`}
          >
            <span
              className={`data text-[0.625rem] transition-colors md:text-[0.6875rem] ${
                isActive ? 'text-(--accent)' : 'text-muted'
              }`}
            >
              {serial(edition)}
            </span>
            <span
              className={`relative z-10 max-w-full font-display text-[0.9375rem] leading-none tracking-[0.02em] uppercase transition-colors md:max-w-[70%] md:text-lg ${
                isDimmed ? 'text-fg/55 group-hover:text-fg' : 'text-fg'
              }`}
            >
              {edition.shortName}
            </span>

            <BottleVisual
              edition={edition}
              decorative
              className={`pointer-events-none absolute -right-1 -bottom-3 hidden h-[5.5rem] rotate-[8deg] transition-opacity md:block ${
                isDimmed ? 'opacity-35 group-hover:opacity-70' : 'opacity-100'
              }`}
            />

            {/* Barra colorida na base: o canhoto da pulseira */}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 bg-(--accent) transition-[height,opacity] duration-200 ${
                isActive ? 'h-1.5 opacity-100' : isDimmed ? 'h-1 opacity-35 group-hover:opacity-80' : 'h-1 opacity-100 group-hover:h-1.5'
              }`}
            />
          </button>
        )
      })}
    </div>
  )
}
