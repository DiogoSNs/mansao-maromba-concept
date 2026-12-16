import { useEffect, useRef, useState } from 'react'
import { BottleVisual } from '../components/bottle/BottleVisual'
import { EDITIONS, type Edition } from '../data/flavors'
import { useEdition } from '../state/edition-context'

const ACTS = [
  { n: '01', title: 'A cultura', text: 'Do treino pesado à resenha que virou movimento nacional.', time: '22:47' },
  { n: '02', title: 'A atmosfera', text: 'Som alto, luz baixa e identidade que não pede licença.', time: '01:30' },
  { n: '03', title: 'O ritual', text: 'Garrafa suando gelo, sabor marcante e presença na mesa.', time: '04:12' },
] as const

/** Qual ato está cruzando o meio da tela (só troca de estado; o movimento entra na Fase 2). */
function useCurrentAct(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const els = refs.current.slice(0, count).filter((el): el is HTMLElement => el !== null)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [count])

  return { refs, current }
}

/** Visão geral: as 6 garrafas em leque, nenhuma em destaque. */
function LineupFan() {
  return (
    <div className="absolute inset-x-0 top-1/2 flex h-[40%] -translate-y-1/2 items-end justify-center">
      {EDITIONS.map((e, i) => {
        const offset = i - (EDITIONS.length - 1) / 2
        return (
          <BottleVisual
            key={e.id}
            edition={e}
            decorative
            className="-mx-[1.9rem] h-full origin-bottom drop-shadow-[0_24px_28px_rgb(0_0_0/0.7)]"
            style={{ rotate: `${offset * 7}deg`, translate: `0 ${Math.abs(offset) * 6}%` }}
          />
        )
      })}
    </div>
  )
}

function StageBottle({ edition }: { edition: Edition }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[34rem] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: `radial-gradient(closest-side, color-mix(in oklab, var(--accent) 12%, transparent), transparent 70%)`,
        }}
      />
      <BottleVisual
        edition={edition}
        banded
        decorative
        className="absolute top-1/2 left-1/2 h-[62%] -translate-x-1/2 -translate-y-1/2 -rotate-[4deg] drop-shadow-[0_36px_40px_rgb(0_0_0/0.8)]"
      />
    </>
  )
}

/**
 * Seção travada em 3 atos. Fase 1: o palco fica fixo (sticky) enquanto os atos passam,
 * com índice e horário acompanhando o ato atual; as transições entram na Fase 2.
 */
export function Acts() {
  const { active } = useEdition()
  const { refs, current } = useCurrentAct(ACTS.length)
  const act = ACTS[current]

  return (
    <section
      id="atos"
      aria-labelledby="atos-titulo"
      className="relative scroll-mt-16 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <h2 id="atos-titulo" className="sr-only">
        Três atos
      </h2>

      {/* Faixa travada no celular: garrafa, ato atual e horário */}
      <div className="sticky top-16 z-20 flex h-[4.5rem] items-center gap-4 overflow-hidden border-y border-line bg-ink/95 px-5 md:hidden">
        <div className="flex h-full w-8 shrink-0 items-center justify-center">
          {active ? (
            <BottleVisual edition={active} decorative className="mt-3 h-[5.5rem] -rotate-[6deg]" />
          ) : (
            <span aria-hidden="true" className="flex gap-0.5">
              {EDITIONS.map((e) => (
                <span key={e.id} className="h-6 w-1" style={{ background: e.accent }} />
              ))}
            </span>
          )}
        </div>
        <p className="min-w-0 flex-1 truncate">
          <span className="data text-xs text-fg">{act.n}</span>
          <span className="label ml-2 text-muted">{act.title}</span>
        </p>
        <p className="shrink-0 font-display text-2xl leading-none">{act.time}</p>
      </div>

      {/* Palco fixo (desktop) */}
      <div className="relative hidden h-svh flex-col justify-between overflow-hidden border-r border-line px-10 pt-28 pb-10 md:sticky md:top-0 md:flex">
        <ol aria-label="Capítulos" className="relative z-10 space-y-2">
          {ACTS.map((a, i) => (
            <li key={a.n} className="flex items-center gap-3" aria-current={i === current ? 'step' : undefined}>
              <span aria-hidden="true" className={`h-px w-6 ${i === current ? 'bg-(--accent)' : 'bg-line'}`} />
              <span className={`data text-xs ${i === current ? 'text-fg' : 'text-muted'}`}>{a.n}</span>
              <span className={`label ${i === current ? 'text-fg' : 'text-muted'}`}>{a.title}</span>
            </li>
          ))}
        </ol>

        {active ? <StageBottle edition={active} /> : <LineupFan />}

        <p className="relative z-10 flex items-baseline justify-between">
          <span className="label text-muted">Hora da noite</span>
          <span className="font-display text-5xl text-fg">{act.time}</span>
        </p>
      </div>

      {/* Atos */}
      <div>
        {ACTS.map((a, i) => (
          <article
            key={a.n}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-index={i}
            aria-labelledby={`ato-${a.n}`}
            className="flex items-center border-b border-line px-5 py-20 sm:px-8 md:min-h-[78svh] md:px-16 md:py-24 lg:px-24"
          >
            <div className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 md:gap-x-10">
              <span
                aria-hidden="true"
                className="font-display text-[clamp(5.5rem,22vw,12rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_var(--color-muted)]"
              >
                {a.n}
              </span>
              <div className="pt-1">
                <h3 id={`ato-${a.n}`} className="font-display text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.9] uppercase">
                  {a.title}
                </h3>
                <p className="mt-5 max-w-[26ch] text-xl leading-snug text-fg/85 md:mt-7 md:text-[1.75rem]">{a.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
