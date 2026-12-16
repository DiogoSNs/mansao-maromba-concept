import { EDITION_COUNT } from '../../data/flavors'
import { useEdition } from '../../state/edition-context'
import { EditionBar } from './EditionBar'
import { editionCardId } from './ids'
import { HeroFocus } from './HeroFocus'
import { HeroOverview } from './HeroOverview'

export function Hero() {
  const { active, clear } = useEdition()

  const backToOverview = () => {
    const previous = active?.id
    clear()
    // O botão some com o estado; o foco volta para o card da edição que estava ativa.
    if (previous) requestAnimationFrame(() => document.getElementById(editionCardId(previous))?.focus())
  }

  return (
    <section
      id="topo"
      aria-label="Edições do Combo de 1L"
      className="relative flex h-svh min-h-[40rem] flex-col pt-16 md:min-h-[46rem] md:pt-[4.75rem]"
    >
      {/* Brilho atmosférico da edição ativa (pedido do briefing, ref-3): baixo, para o chão continuar preto. */}
      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[55%] left-1/2 aspect-square w-[120vmax] -translate-x-1/2 -translate-y-1/2 md:w-[80vmax]"
          style={{
            background:
              'radial-gradient(closest-side, color-mix(in oklab, var(--accent) 14%, transparent), color-mix(in oklab, var(--accent) 4%, transparent) 50%, transparent 72%)',
          }}
        />
      )}

      <div className="relative isolate flex-1">
        {active ? <HeroFocus edition={active} onBack={backToOverview} /> : <HeroOverview />}
      </div>

      <div className="relative z-40 px-3 pt-2 pb-3 sm:px-4 md:px-10 md:pt-3 md:pb-6">
        <EditionBar />
      </div>

      <p className="sr-only" aria-live="polite">
        {active
          ? `Edição ${active.number} de ${EDITION_COUNT}: ${active.name}. ${active.tagline}`
          : `Visão geral: ${EDITION_COUNT} edições.`}
      </p>
    </section>
  )
}
