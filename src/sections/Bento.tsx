import type { CSSProperties, ReactNode } from 'react'
import { BottleVisual } from '../components/bottle/BottleVisual'
import { WristbandStrip } from '../components/ui/WristbandStrip'
import { EDITIONS, serial, serialOfTotal, type Edition } from '../data/flavors'
import { useEdition } from '../state/edition-context'

const TIMELINE = [
  { time: '22:47', title: 'A cultura' },
  { time: '01:30', title: 'A atmosfera' },
  { time: '04:12', title: 'O ritual' },
] as const

function Card({ children, className = '', color }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div
      className={`stub-cut relative overflow-hidden border border-line bg-surface ${className}`}
      style={color ? ({ '--accent': color } as CSSProperties) : undefined}
    >
      {children}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-(--accent)" />
    </div>
  )
}

/** Ficha da edição ativa. */
function EditionSheet({ edition }: { edition: Edition }) {
  const [volume, profile] = edition.spec.split('//').map((s) => s.trim())
  return (
    <Card color={edition.accent} className="grid min-h-[30rem] grid-cols-[minmax(0,1fr)_auto] p-6 md:col-span-2 md:row-span-2 md:p-9">
      <div className="flex flex-col justify-between gap-10">
        <div>
          <h3 className="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[1.4] uppercase">{edition.name}</h3>
          <p className="mt-5 max-w-[24ch] text-lg leading-snug text-fg/85">{edition.tagline}</p>
        </div>
        <dl className="grid max-w-xs grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2.5">
          <dt className="label text-muted">Volume</dt>
          <dd className="data text-xs text-fg">{volume}</dd>
          <dt className="label text-muted">Perfil</dt>
          <dd className="data text-xs text-fg">{profile}</dd>
          <dt className="label text-muted">Edição</dt>
          <dd className="data text-xs text-fg">{serialOfTotal(edition)}</dd>
        </dl>
      </div>
      <BottleVisual edition={edition} banded className="h-[22rem] self-center md:h-[30rem]" />
    </Card>
  )
}

/** Visão geral: a linha inteira, nenhuma edição em destaque. */
function LineupSheet() {
  return (
    <Card className="flex min-h-[30rem] flex-col justify-between gap-8 p-6 md:col-span-2 md:row-span-2 md:p-9">
      <div>
        <h3 className="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[1.4] uppercase">Seis edições, um litro cada.</h3>
        <p className="mt-5 max-w-[30ch] text-lg leading-snug text-fg/85">
          Escolha uma na lista ou na barra do topo para abrir a ficha.
        </p>
      </div>
      <div className="mx-auto grid w-full max-w-[34rem] grid-cols-6 items-end gap-1.5 sm:gap-3" aria-hidden="true">
        {EDITIONS.map((e, i) => (
          <BottleVisual
            key={e.id}
            edition={e}
            decorative
            className="w-full drop-shadow-[0_20px_24px_rgb(0_0_0/0.7)]"
            style={{ translate: `0 ${i % 2 ? 6 : 0}%` }}
          />
        ))}
      </div>
    </Card>
  )
}

export function Bento() {
  const { active, activeId, select } = useEdition()

  return (
    <section aria-labelledby="ficha-titulo" className="px-3 py-24 sm:px-4 md:px-10 md:py-32">
      <h2 id="ficha-titulo" className="mb-8 font-display text-[clamp(3rem,10vw,7.5rem)] leading-[0.88] uppercase md:mb-12">
        Ficha da noite
      </h2>

      <div className="grid gap-3 md:grid-cols-4 md:grid-rows-[minmax(17rem,auto)_minmax(17rem,auto)]">
        {active ? <EditionSheet edition={active} /> : <LineupSheet />}

        {/* Índice das 6 cores */}
        <Card className="p-2 md:col-span-2 md:p-3" color="var(--color-line)">
          <ul aria-label="Trocar edição" className="divide-y divide-line">
            {EDITIONS.map((e) => {
              const isActive = activeId === e.id
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => select(e.id)}
                    style={{ '--accent': e.accent } as CSSProperties}
                    className="group grid w-full cursor-pointer grid-cols-[2.25rem_2.5rem_minmax(0,1fr)] items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-white/[0.03] sm:grid-cols-[2.25rem_2.5rem_minmax(0,1fr)_auto]"
                  >
                    <span
                      aria-hidden="true"
                      className={`tab-cut h-3 w-9 bg-(--accent) transition-opacity ${
                        activeId && !isActive ? 'opacity-35 group-hover:opacity-80' : 'opacity-100'
                      }`}
                    />
                    <span className="data text-xs text-muted">{serial(e)}</span>
                    <span className={`truncate font-display text-lg leading-none uppercase ${isActive ? 'text-(--accent)' : 'text-fg'}`}>
                      {e.name}
                    </span>
                    <span className="data hidden text-[0.6875rem] text-muted sm:block">{e.spec.split('//')[1].trim()}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Card>

        {/* Pulseira */}
        <Card className="flex min-h-[17rem] flex-col justify-end p-6">
          <WristbandStrip
            text="A NOITE É NOSSA • O SHAPE FALA •"
            angle={-9}
            className="top-[26%]"
            printClassName="py-2.5 text-xs font-bold"
          />
          <p className="relative max-w-[18ch] font-display text-3xl leading-[0.95] uppercase">
            Uma pulseira, seis cores.
          </p>
          <p className="relative mt-2 text-sm text-muted">Escolha a sua e a noite muda de cor.</p>
        </Card>

        {/* Linha do tempo dos atos */}
        <Card className="flex min-h-[17rem] flex-col justify-between gap-6 p-6">
          <h3 className="max-w-[12ch] font-display text-3xl leading-[0.95] uppercase">Da resenha ao amanhecer</h3>
          <ol className="relative space-y-3 border-l border-line pl-4">
            {TIMELINE.map((t) => (
              <li key={t.time} className="relative flex items-baseline gap-3">
                <span aria-hidden="true" className="absolute top-1/2 -left-[1.3rem] size-1.5 -translate-y-1/2 bg-(--accent)" />
                <span className="font-display text-2xl leading-none">{t.time}</span>
                <span className="label text-muted">{t.title}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </section>
  )
}
