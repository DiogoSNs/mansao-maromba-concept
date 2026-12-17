import { useLayoutEffect, useRef, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { BrandLogo } from '../components/brand/BrandLogo'
import { EDITION_COUNT, serial } from '../data/flavors'
import { useScrollTo } from '../lib/use-scroll-to'
import { useEdition } from '../state/edition-context'
import { actScrollTarget } from './acts/act-nav'

/** Eventos que só uma pessoa gera: a partir deles a troca de fundo passa a animar. */
const INPUT_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const

/**
 * Marca a header com `data-over-hero`: "true" enquanto ainda há Hero (#topo) atrás da barra,
 * ou seja, o fundo do Hero passa da altura da header. Geometria real (não um scrollY fixo),
 * medida no mount, no scroll e no resize. Modo destaque e drawer não mudam a altura do Hero:
 * a barra segue transparente com eles abertos.
 *
 * Escreve direto no DOM, dentro do próprio evento de scroll: a troca pinta no mesmo quadro
 * (um setState do React só pintaria no seguinte) e a navbar não re-renderiza ao rolar.
 * `data-animated` liga a transição só depois da primeira interação: a restauração de scroll
 * do F5 troca o fundo direto, sem um fade de transparente para opaco.
 */
function useOverHero(headerRef: RefObject<HTMLElement | null>) {
  // Layout effect: a primeira medida sai antes da primeira pintura. No F5 o navegador costuma
  // restaurar o scroll no mesmo commit em que a página monta (sem evento de scroll depois).
  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return
    let frame = 0
    const measure = () => {
      frame = 0
      // Buscado a cada medida: o Hero remonta (ex.: ao sair do AgeGate).
      const hero = document.getElementById('topo')
      const over = Boolean(hero) && hero!.getBoundingClientRect().bottom > header.getBoundingClientRect().height
      header.dataset.overHero = String(over)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    // Scroll: mede no próprio evento (o navegador já o entrega no máximo uma vez por quadro).
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', schedule)

    const arm = () => {
      header.dataset.animated = 'true'
      INPUT_EVENTS.forEach((type) => window.removeEventListener(type, arm))
    }
    INPUT_EVENTS.forEach((type) => window.addEventListener(type, arm, { passive: true }))

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', schedule)
      INPUT_EVENTS.forEach((type) => window.removeEventListener(type, arm))
    }
  }, [headerRef])
}

export function Navbar() {
  const { active, clear } = useEdition()
  const scrollTo = useScrollTo()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 })

  // stopPropagation: o Lenis (anchors: true) escuta cliques em links "#…" no window e
  // rolaria até o topo da seção, por cima do alvo calculado aqui.
  const explore = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    e.stopPropagation()
    scrollTo(actScrollTarget(0) ?? '#atos')
  }
  // Logo: volta ao Hero na visão geral, com as seis edições à mostra.
  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    e.stopPropagation()
    clear()
    scrollTo(0)
  }

  // Sobre o Hero a barra é transparente; nas seções abaixo ganha o fundo opaco (camada própria
  // que só anima opacidade, para logo, pill e botão nunca piscarem).
  const headerRef = useRef<HTMLElement>(null)
  useOverHero(headerRef)
  const surface =
    'transition-opacity duration-0 nav-ease group-data-[animated=true]/header:duration-300 group-data-[over-hero=true]/header:opacity-0'

  return (
    // data-over-hero começa "true" (topo); depois só o useOverHero escreve nele.
    <header ref={headerRef} data-over-hero="true" className="group/header fixed inset-x-0 top-0 z-50">
      {/* Fundo opaco + sombra curta abaixo (transição para a página em vez de um corte seco) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-ink after:absolute after:inset-x-0 after:top-full after:h-6 after:bg-linear-to-b after:from-ink/55 after:to-transparent ${surface}`}
      />
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:px-6 md:h-[4.75rem] md:px-10"
      >
        {/* Logo: uma luz atravessa o símbolo e um fio na cor da edição desliza sob o nome (branco sólido mantido) */}
        <a
          href="#topo"
          onClick={toTop}
          className="group logo-shine-trigger flex shrink-0 items-center gap-2 justify-self-start font-display text-lg leading-none tracking-[0.01em] whitespace-nowrap uppercase transition-transform duration-200 active:scale-[0.97] sm:gap-2.5 sm:text-2xl"
        >
          {/* Sem edição o acento é branco como a logo: a luz que passa usa o prata gelo */}
          <span
            className="contents"
            style={{ '--logo-shine': active ? 'var(--accent)' : '#9AA3B2' } as CSSProperties}
          >
            <BrandLogo variant="symbol" className="logo-shine h-7 sm:h-9 md:h-10" />
          </span>
          <span className="relative">
            Mansão Maromba
            <span
              aria-hidden="true"
              className="nav-ease absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-(--accent) transition-[scale,background-color] duration-500 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
            />
          </span>
        </a>

        {/* Indicador da edição ativa: ponto com brilho na cor da edição. Do sm para cima, coluna
            central do grid 1fr / auto / 1fr: fica no eixo da header mesmo com logo e botão de
            larguras diferentes. No celular o logo não deixa espaço para o eixo exato; o flex
            justify-between o põe no meio do espaço livre, sem encostar no logo nem no botão. */}
        <p className="inline-flex min-w-0 items-center gap-2.5 justify-self-center text-muted">
          {/* -0.5px (sm+): mede-se o meio das maiúsculas do text-xs meio pixel acima do centro da caixa */}
          <span aria-hidden="true" className="nav-dot relative block size-2 shrink-0 sm:-translate-y-[0.5px]">
            <span
              className="absolute inset-0 rounded-full bg-(--accent) transition-[background-color,opacity] duration-700"
              style={{ opacity: active ? 1 : 0.5 }}
            />
            {active && (
              <span className="absolute -inset-1.5 rounded-full bg-(--accent) opacity-30 blur-[6px] transition-colors duration-700" />
            )}
          </span>
          {/* Caixa de 16px simétrica (sem line-height 1.5 herdado): cabe til e cedilha sem cortar */}
          <span className="relative inline-flex h-4 min-w-0 items-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active?.id ?? 'all'}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-110%', opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="flex min-w-0 items-baseline gap-2 leading-4"
              >
                {active ? (
                  <>
                    <span className="data text-[0.6875rem] leading-4 text-fg sm:text-xs">
                      <span className="hidden sm:inline">Nº </span>
                      {serial(active)}
                    </span>
                    <span className="label hidden truncate leading-4 md:inline">{active.name}</span>
                  </>
                ) : (
                  <>
                    <span className="data text-[0.6875rem] leading-4 text-fg sm:text-xs">{String(EDITION_COUNT).padStart(2, '0')}</span>
                    <span className="label hidden leading-4 sm:inline">edições</span>
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>

        {/* Explorar: preenchimento na cor da edição varre da esquerda, o texto rola e a seta atravessa.
            Em repouso nada sai do lugar (só transform; o conteúdo fica sempre centrado). */}
        <a
          href="#atos"
          onClick={explore}
          className="group relative isolate inline-flex h-10 shrink-0 items-center gap-1.5 justify-self-end px-4 font-display text-base leading-none tracking-[0.04em] text-ink uppercase transition-transform duration-200 active:scale-[0.97] sm:px-5 md:h-11 md:px-7 md:text-lg"
        >
          {/* Chanfro numa camada própria: o clip-path no link cortaria o anel de foco. */}
          <span aria-hidden="true" className="chamfer absolute inset-0 -z-10 overflow-hidden bg-fg">
            {/* Sem edição o acento é o mesmo branco do botão: a varredura usa o prata gelo dos títulos */}
            <span
              className="nav-ease absolute inset-0 origin-left scale-x-0 transition-[scale,background-color] duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
              style={{ backgroundColor: active ? 'var(--accent)' : '#C9CFD9' }}
            />
          </span>

          <span className="relative block h-[1.15em] overflow-hidden leading-[1.15]">
            <span className="nav-ease block transition-[translate] duration-500 group-hover:-translate-y-full group-focus-visible:-translate-y-full">
              Explorar
            </span>
            <span
              aria-hidden="true"
              className="nav-ease absolute inset-x-0 top-0 block translate-y-full transition-[translate] duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0"
            >
              Explorar
            </span>
          </span>

          <span aria-hidden="true" className="relative hidden size-4 overflow-hidden sm:block">
            <ArrowDownRight
              className="nav-ease absolute inset-0 size-4 transition-[translate] duration-500 group-hover:translate-x-full group-hover:translate-y-full group-focus-visible:translate-x-full group-focus-visible:translate-y-full"
              strokeWidth={2.5}
            />
            <ArrowDownRight
              className="nav-ease absolute inset-0 size-4 -translate-x-full -translate-y-full transition-[translate] delay-75 duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0"
              strokeWidth={2.5}
            />
          </span>
        </a>
      </nav>

      {/* Progresso da noite: hairline com a parte percorrida na cor da edição (visível também no Hero) */}
      <div aria-hidden="true" className="relative h-px bg-line">
        <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-(--accent) transition-colors duration-700" />
      </div>
    </header>
  )
}
