import { BrandLogo } from '../components/brand/BrandLogo'
import { EDITION_COUNT, serial } from '../data/flavors'
import { useEdition } from '../state/edition-context'

export function Navbar() {
  const { active } = useEdition()

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-linear-to-b from-ink via-ink/85 to-transparent">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 md:h-[4.75rem] md:px-10"
      >
        <a
          href="#topo"
          className="flex shrink-0 items-center gap-2 font-display text-lg leading-none tracking-[0.01em] whitespace-nowrap uppercase sm:gap-2.5 sm:text-2xl"
        >
          <BrandLogo variant="symbol" className="h-7 sm:h-9 md:h-10" />
          Mansão Maromba
        </a>

        {/* Indicador da edição ativa */}
        <p className="flex min-w-0 items-center gap-2.5 text-muted">
          <span
            className="tab-cut h-2 w-6 shrink-0 bg-(--accent) transition-colors"
            style={{ opacity: active ? 1 : 0.35 }}
            aria-hidden="true"
          />
          {active ? (
            <span className="flex min-w-0 items-baseline gap-2">
              <span className="data text-[0.6875rem] text-fg sm:text-xs">
                <span className="hidden sm:inline">Nº </span>
                {serial(active)}
              </span>
              <span className="label hidden truncate md:inline">{active.name}</span>
            </span>
          ) : (
            <span className="flex items-baseline gap-1.5">
              <span className="data text-[0.6875rem] text-fg sm:text-xs">
                {String(EDITION_COUNT).padStart(2, '0')}
              </span>
              <span className="label hidden sm:inline">edições</span>
            </span>
          )}
        </p>

        <a
          href="#atos"
          className="chamfer inline-flex h-10 shrink-0 items-center bg-fg px-4 font-display text-base leading-none tracking-[0.04em] text-ink uppercase transition-colors hover:bg-(--accent) sm:px-5 md:h-11 md:px-7 md:text-lg"
        >
          Explorar
        </a>
      </nav>
    </header>
  )
}
