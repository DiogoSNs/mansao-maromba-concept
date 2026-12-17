import type { CSSProperties, KeyboardEvent } from 'react'
import { motion, type Variants } from 'framer-motion'
import { BOTTLE_SIZES, prefetchBottle } from '../../components/bottle/bottle-sizes'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { EDITIONS, serial, type Edition } from '../../data/flavors'
import { EASE_OUT, SPRING_INDICATOR } from '../../lib/motion'
import { useEdition } from '../../state/edition-context'
import { editionCardId } from './ids'

const NAV_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End'])

/**
 * Barra de 6 cards na base do hero, igual nos dois estados.
 * Clicar no card ativo volta para a visão geral.
 * Teclado: Tab entra e sai; ← → Home End andam entre os cards (no modo destaque,
 * a edição acompanha o foco); Enter/Espaço escolhe; Esc volta à visão geral.
 */
export function EditionBar() {
  const { activeId, toggle, select } = useEdition()

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!NAV_KEYS.has(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const index = EDITIONS.findIndex((ed) => document.getElementById(editionCardId(ed.id)) === document.activeElement)
    if (index < 0) return
    e.preventDefault()
    const n = EDITIONS.length
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (index + (e.key === 'ArrowRight' ? 1 : -1) + n) % n
    document.getElementById(editionCardId(EDITIONS[next].id))?.focus()
    if (activeId) select(EDITIONS[next].id)
  }

  return (
    <motion.div
      role="group"
      aria-label="Edições"
      aria-describedby="edicoes-dica"
      onKeyDown={onKeyDown}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT }}
      className="grid grid-cols-3 gap-2 md:gap-3 lg:grid-cols-6"
    >
      {EDITIONS.map((edition) => (
        <EditionCard
          key={edition.id}
          edition={edition}
          isActive={activeId === edition.id}
          isDimmed={activeId !== null && activeId !== edition.id}
          onToggle={() => toggle(edition.id)}
        />
      ))}
      <p id="edicoes-dica" className="sr-only">
        Use as setas para percorrer as edições e Esc para voltar à visão geral.
      </p>
    </motion.div>
  )
}

const lift: Variants = {
  rest: { y: 0, rotate: 7 },
  hover: { y: -6, rotate: 2, transition: { type: 'spring', stiffness: 380, damping: 20 } },
}

interface EditionCardProps {
  edition: Edition
  isActive: boolean
  isDimmed: boolean
  onToggle: () => void
}

function EditionCard({ edition, isActive, isDimmed, onToggle }: EditionCardProps) {
  return (
    <motion.button
      id={editionCardId(edition.id)}
      type="button"
      aria-pressed={isActive}
      onClick={onToggle}
      onPointerEnter={() => prefetchBottle(edition)}
      onFocus={() => prefetchBottle(edition)}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      style={{ '--accent': edition.accent } as CSSProperties}
      className="group relative isolate flex h-[4.5rem] cursor-pointer flex-col justify-between overflow-hidden border border-line bg-surface/92 px-2.5 pt-2 pb-2.5 text-left transition-colors duration-300 hover:border-(--accent)/45 sm:px-3 md:h-[5.75rem] md:px-3.5 md:pt-3 md:pb-3.5"
    >
      {/* Moldura ativa: desliza de card em card (layoutId) */}
      {isActive && (
        <motion.span
          layoutId="edition-active"
          transition={SPRING_INDICATOR}
          aria-hidden="true"
          className="absolute inset-0 -z-10 border border-(--accent)/70 bg-[color-mix(in_oklab,var(--accent)_12%,var(--color-surface))]"
        />
      )}

      {/* Brilho de borda na cor da edição, vindo do canto da garrafa */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(120% 110% at 88% 110%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 62%)',
        }}
      />

      <span className={`data text-[0.625rem] transition-colors md:text-[0.6875rem] ${isActive ? 'text-(--accent)' : 'text-muted'}`}>
        {serial(edition)}
      </span>
      <span
        className={`relative max-w-[calc(100%-1.6rem)] font-display text-[0.9375rem] leading-[0.95] tracking-[0.02em] uppercase transition-colors md:max-w-[calc(100%-2.4rem)] md:text-lg ${
          isDimmed ? 'text-fg/55 group-hover:text-fg' : 'text-fg'
        }`}
      >
        {edition.shortName}
      </span>

      {/* Garrafa inteira, dentro do card, com respiro à direita */}
      <motion.span
        variants={lift}
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 right-2 -mt-[1.65rem] h-[3.3rem] transition-opacity duration-300 md:right-3 md:-mt-[2.3rem] md:h-[4.6rem] ${
          isDimmed ? 'opacity-40 group-hover:opacity-90' : 'opacity-100'
        }`}
      >
        <BottleVisual
          edition={edition}
          decorative
          sizes={BOTTLE_SIZES.chip}
          className="h-full drop-shadow-[0_8px_10px_rgb(0_0_0/0.6)]"
        />
      </motion.span>

      {/* Linha de cor na base: o código da edição */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[3px] bg-(--accent) transition-opacity duration-300 ${
          isActive ? 'opacity-100' : isDimmed ? 'opacity-30 group-hover:opacity-80' : 'opacity-90'
        }`}
      />
    </motion.button>
  )
}
