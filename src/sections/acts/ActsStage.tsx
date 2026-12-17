import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, cubicBezier, motion, useTransform, type MotionValue } from 'framer-motion'
import { ArrowDown, AudioLines, IdCard, Layers, Milk, Snowflake, Sparkles, type LucideIcon } from 'lucide-react'
import { BOTTLE_SIZES } from '../../components/bottle/bottle-sizes'
import { BottleVisual } from '../../components/bottle/BottleVisual'
import { serialOfTotal, type Edition } from '../../data/flavors'
import { ACT_WINDOWS, ACTS, STOPS } from './acts-data'
import { NightClock } from './NightClock'
import { FAN, LEAD_SLOT, leadTrack, otherTrack, type Pose, type StageLayout } from './poses'
import { ProgressRail } from './ProgressRail'
import { SoundWave } from './SoundWave'

export interface ActsStageProps {
  progress: MotionValue<number>
  /** Ato em cena (0, 1, 2): só muda estado discreto (rail, onda, foco de teclado). */
  act: number
  layout: StageLayout
  lead: Edition
  others: readonly Edition[]
  onJump: (index: number) => void
  onRitual: () => void
  /** Modo estático (prefers-reduced-motion): sem loops nem rail. */
  still?: boolean
}

const STOP_LIST = [...STOPS]
const poseEase = cubicBezier(0.65, 0, 0.35, 1)

/** Opacidade de um ato pela janela dele: entra, segura, sai. */
function useActWindow(progress: MotionValue<number>, index: number) {
  return useTransform(progress, [...ACT_WINDOWS[index]], [0, 1, 1, 0])
}

/** Uma trilha de poses vira cinco motion values (só transform e opacity). */
function useTrack(progress: MotionValue<number>, track: Pose[]) {
  const pick = (k: keyof Pose) => track.map((pose) => pose[k])
  const x = useTransform(progress, STOP_LIST, pick('x'), { ease: poseEase })
  const y = useTransform(progress, STOP_LIST, pick('y'), { ease: poseEase })
  return {
    x: useTransform(x, (v) => `${v}vw`),
    y: useTransform(y, (v) => `${v}svh`),
    scale: useTransform(progress, STOP_LIST, pick('s'), { ease: poseEase }),
    rotate: useTransform(progress, STOP_LIST, pick('r'), { ease: poseEase }),
    opacity: useTransform(progress, STOP_LIST, pick('o')),
  }
}

/**
 * Palco dos 3 atos: uma garrafa contínua atravessa três cenas distintas
 * (esquadrão em leque → protagonista em diagonal → macro de fechamento).
 */
export function ActsStage({ progress, act, layout, lead, others, onJump, onRitual, still = false }: ActsStageProps) {
  const desktop = layout === 'desktop'
  const lead$ = useMemo(() => leadTrack(layout), [layout])
  const otherSlots = FAN.map((_, i) => i).filter((i) => i !== LEAD_SLOT)

  return (
    // Recorte nas laterais e embaixo; em cima fica livre para a garrafa descer do hero.
    <div className="glow-shift relative h-full overflow-x-clip [clip-path:inset(-200svh_0_0_0)]">
      <StageLights progress={progress} desktop={desktop} />

      {ACTS.map((_, i) => (
        <ActType key={i} index={i} layer="back" progress={progress} desktop={desktop} />
      ))}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {others.map((edition, k) => {
          const slot = otherSlots[k]
          return (
            <StageBottle
              key={edition.id}
              edition={edition}
              progress={progress}
              track={otherTrack(layout, FAN[slot])}
              z={10 - Math.round(Math.abs(FAN[slot]) * 2)}
            />
          )
        })}
        <LeadBottle edition={lead} progress={progress} track={lead$} />
      </div>

      <ActType index={1} layer="front" progress={progress} desktop={desktop} />

      {/* Trilho de capítulos */}
      {!still && (
        <div
          className={
            desktop
              ? 'absolute top-1/2 left-[2.5vw] z-50 h-[36svh] -translate-y-1/2'
              : 'absolute inset-x-5 top-[4.6rem] z-50 md:top-[5.6rem]'
          }
        >
          <ProgressRail progress={progress} act={act} onJump={onJump} orientation={desktop ? 'vertical' : 'horizontal'} />
        </div>
      )}

      <ActCopy progress={progress} act={act} desktop={desktop} lead={lead} onRitual={onRitual} still={still} />

      {/* Molduras de cena (desktop) */}
      {desktop && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 bottom-8 z-50 flex items-end justify-between">
          <div className="flex items-end gap-4">
            <span className="size-9 border-b border-l border-fg/35" />
            <span className="data -mb-1 text-[0.6875rem] text-muted">[ Ato {ACTS[act].n} ]</span>
          </div>
          <span className="size-9 border-r border-b border-fg/35" />
        </div>
      )}
    </div>
  )
}

/* ---------------------------------------------------------------- garrafas */

const BOTTLE_BOX =
  'absolute top-1/2 left-1/2 h-[46svh] aspect-[1/3] -translate-x-1/2 -translate-y-1/2 will-change-transform md:h-[82svh]'

function StageBottle({ edition, progress, track, z }: { edition: Edition; progress: MotionValue<number>; track: Pose[]; z: number }) {
  const style = useTrack(progress, track)
  return (
    <motion.div style={{ ...style, zIndex: z }} className={BOTTLE_BOX}>
      <BottleVisual
        edition={edition}
        decorative
        load="lazy"
        sizes={BOTTLE_SIZES.orbit}
        className="h-full drop-shadow-[0_30px_34px_rgb(0_0_0/0.75)]"
      />
    </motion.div>
  )
}

function LeadBottle({ edition, progress, track }: { edition: Edition; progress: MotionValue<number>; track: Pose[] }) {
  const style = useTrack(progress, track)
  // Ato 02: contorno na cor da edição (silhueta da própria foto) + halo baixo.
  const contour = useActWindow(progress, 1)
  // Ato 03: a luz de palco cai sobre o rótulo.
  const labelLight = useActWindow(progress, 2)
  // A máscara só precisa da silhueta (e vai com blur): a foto de 300px basta. Máscara CSS
  // é buscada em modo CORS, sem reaproveitar o cache da <img>, então quanto menor melhor.
  const mask = `url(${edition.imageSmall}) center / contain no-repeat`

  return (
    <motion.div style={{ ...style, zIndex: 30 }} className={BOTTLE_BOX}>
      <motion.div
        style={{ opacity: contour }}
        className="absolute inset-y-[-8%] -inset-x-[120%] will-change-[opacity]"
        aria-hidden="true"
      >
        <div
          className="h-full w-full"
          style={{ background: 'radial-gradient(closest-side, color-mix(in oklab, var(--glow) 18%, transparent), transparent 72%)' }}
        />
      </motion.div>
      <motion.div style={{ opacity: contour }} className="absolute inset-0 will-change-[opacity]" aria-hidden="true">
        <div
          className="absolute inset-0 scale-[1.022] bg-(--accent) opacity-80 blur-[1.5px] transition-colors duration-700"
          style={{ mask, WebkitMask: mask } as CSSProperties}
        />
      </motion.div>
      <AnimatePresence initial={false}>
        <motion.div
          key={edition.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <BottleVisual
            edition={edition}
            decorative
            load="lazy"
            sizes={BOTTLE_SIZES.stage}
            className="h-full drop-shadow-[0_40px_48px_rgb(0_0_0/0.8)]"
          />
        </motion.div>
      </AnimatePresence>
      <motion.div
        style={{ opacity: labelLight }}
        className="pointer-events-none absolute inset-x-[-10%] top-[34%] h-[40%] mix-blend-screen will-change-[opacity]"
        aria-hidden="true"
      >
        <div
          className="h-full w-full"
          style={{ background: 'radial-gradient(closest-side, rgb(245 245 247 / 0.16), transparent 75%)' }}
        />
      </motion.div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- luz de cena */

function StageLights({ progress, desktop }: { progress: MotionValue<number>; desktop: boolean }) {
  const formation = useActWindow(progress, 0)
  const ritual = useActWindow(progress, 2)
  const spotX = desktop ? '47vw' : '56vw'

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      {/* Ato 01: chão iluminado sob o esquadrão */}
      <motion.div
        style={{
          opacity: formation,
          background: desktop
            ? 'radial-gradient(30vw 12svh at 38vw 76%, rgb(245 245 247 / 0.08), transparent 70%)'
            : 'radial-gradient(52vw 7svh at 50% 54%, rgb(245 245 247 / 0.08), transparent 70%)',
        }}
        className="absolute inset-0 will-change-[opacity]"
      />
      {/* Ato 03: canhão de luz, poça no rótulo e vinheta fechando o palco */}
      <motion.div style={{ opacity: ritual }} className="absolute inset-0 will-change-[opacity]">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse 70% 80% at ${spotX} 55%, transparent 30%, rgb(5 5 5 / 0.82) 100%)` }}
        />
        <div
          className="absolute top-0 h-full -translate-x-1/2 blur-2xl"
          style={{
            left: spotX,
            width: desktop ? '42vw' : '96vw',
            background: 'linear-gradient(to bottom, rgb(245 245 247 / 0.18), rgb(245 245 247 / 0.05) 55%, transparent 85%)',
            clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(${desktop ? '18vw 22svh' : '40vw 14svh'} at ${spotX} ${desktop ? '62%' : '40%'}, color-mix(in oklab, var(--glow) 20%, transparent), transparent 70%)`,
          }}
        />
      </motion.div>
    </div>
  )
}

/* ---------------------------------------------------------------- tipografia */

function ActType({ index, layer, progress, desktop }: { index: number; layer: 'back' | 'front'; progress: MotionValue<number>; desktop: boolean }) {
  const act = ACTS[index]
  const [a, , , d] = ACT_WINDOWS[index]
  const opacity = useActWindow(progress, index)
  const x = useTransform(progress, [a, Math.min(d, 1)], desktop ? ['4vw', '-4vw'] : ['4vw', '-4vw'])
  const chars = Math.max(...act.lines.map((l) => l.length))
  const fontSize = desktop ? `min(13vw, calc(58vw / ${chars * 0.5}), 25svh)` : `calc(88vw / ${chars * 0.5})`
  const [l1, l2] = act.lines
  const front = layer === 'front'

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, x }}
      className={`pointer-events-none absolute will-change-[transform,opacity] ${front ? 'z-40' : 'z-10'} ${
        desktop
          ? 'top-1/2 left-[9vw] -translate-y-1/2'
          : `inset-x-4 -translate-y-1/2 text-center ${index === 0 ? 'top-[22%]' : 'top-[37%]'}`
      }`}
    >
      <p className="font-display leading-[0.88] tracking-[0.005em] whitespace-nowrap uppercase" style={{ fontSize }}>
        {index === 0 && (
          <>
            <span className="block text-fg/90">{l1}</span>
            <span className="text-outline block" style={{ '--stroke': 'rgb(161 161 170 / 0.7)' } as CSSProperties}>
              {l2}
            </span>
          </>
        )}
        {index === 1 && !front && (
          <>
            <EchoLine>{l1}</EchoLine>
            <EchoLine>{l2}</EchoLine>
          </>
        )}
        {index === 1 && front && (
          <>
            <span className="invisible block">{l1}</span>
            {/* Contorno da linha de baixo por cima da garrafa: ela cruza a palavra em camadas */}
            <span className="text-outline block" style={{ '--stroke': 'var(--accent)', '--stroke-w': '1.5px' } as CSSProperties}>
              {l2}
            </span>
          </>
        )}
        {index === 2 && (
          <>
            <span className="text-outline block" style={{ '--stroke': 'rgb(245 245 247 / 0.45)' } as CSSProperties}>
              {l1}
            </span>
            {/* O agudo de ATÉ sobe acima da caixa-alta: respiro próprio */}
            <span className="block pt-[0.12em] text-(--accent) transition-colors duration-700">{l2}</span>
          </>
        )}
      </p>
    </motion.div>
  )
}

/** Linha sólida com eco em contorno na cor da edição, deslocado para baixo e à direita. */
function EchoLine({ children }: { children: ReactNode }) {
  return (
    <span className="relative block">
      <span
        className="text-outline absolute inset-0 translate-x-[0.035em] translate-y-[0.035em]"
        style={{ '--stroke': 'var(--accent)', '--stroke-w': '2px' } as CSSProperties}
      >
        {children}
      </span>
      <span className="relative text-fg">{children}</span>
    </span>
  )
}

/* ---------------------------------------------------------------- texto */

function ActCopy({
  progress,
  act,
  desktop,
  lead,
  onRitual,
  still,
}: {
  progress: MotionValue<number>
  act: number
  desktop: boolean
  lead: Edition
  onRitual: () => void
  still: boolean
}) {
  const profile = lead.spec.split('//')[1]?.trim() ?? ''

  return (
    <div
      className={
        desktop
          ? 'absolute top-1/2 right-[4vw] z-50 w-[min(27vw,25rem)] -translate-y-1/2'
          : 'absolute inset-x-5 top-[60%] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col'
      }
    >
      {/* Fundo de leitura no celular: o céu continua, o texto ganha chão */}
      {!desktop && <div aria-hidden="true" className="absolute -inset-x-5 -top-10 -bottom-6 -z-10 bg-linear-to-t from-ink via-ink/85 to-transparent" />}

      <div className={desktop ? '' : 'flex items-end justify-between gap-4'}>
        <div aria-hidden="true" className="grid">
          {ACTS.map((a, i) => (
            <ActLabel key={a.n} index={i} progress={progress} />
          ))}
        </div>
        <NightClock
          progress={progress}
          className={desktop ? 'mt-4 text-[clamp(4.5rem,7.2vw,8rem)]' : 'text-[3.1rem]'}
        />
      </div>

      <div className={`grid ${desktop ? 'mt-7' : 'mt-3'}`}>
        <ActArticle index={0} progress={progress} interactive={act === 0}>
          {desktop && (
            <ul className="mt-6 space-y-1.5 border-l border-line pl-4">
              {['Cultura fitness', 'Resenha', 'Rolê noturno'].map((pillar) => (
                <li key={pillar} className="font-display text-2xl leading-tight text-fg/90 uppercase">
                  {pillar}
                </li>
              ))}
            </ul>
          )}
          <ul className={`flex flex-wrap gap-2 ${desktop ? 'mt-6' : 'mt-3'}`}>
            <Tag icon={Layers}>06 edições</Tag>
            <Tag icon={Milk}>1L cada</Tag>
            <Tag icon={IdCard}>+18</Tag>
          </ul>
        </ActArticle>

        <ActArticle index={1} progress={progress} interactive={act === 1}>
          <div className={`border border-line bg-surface/55 backdrop-blur-md ${desktop ? 'mt-7 p-4' : 'mt-3 p-3'}`}>
            <ul className="flex flex-wrap gap-2">
              <Tag>Volume 1L</Tag>
              {profile && <Tag>{profile}</Tag>}
            </ul>
            <SoundWave playing={act === 1 && !still} className={desktop ? 'mt-5 h-12' : 'mt-3 h-8'} />
            {desktop && (
              <p className="mt-4 flex items-center justify-between border-t border-line pt-3 text-muted">
                <span className="label flex items-center gap-2">
                  <AudioLines className="size-3.5 text-(--accent)" strokeWidth={2} aria-hidden="true" />
                  Som alto, luz baixa
                </span>
                <span className="data text-[0.6875rem] text-fg">{serialOfTotal(lead)}</span>
              </p>
            )}
          </div>
        </ActArticle>

        <ActArticle index={2} progress={progress} interactive={act === 2}>
          <dl className={`grid ${desktop ? 'mt-7 gap-3' : 'mt-3 grid-cols-3 gap-2'}`}>
            <Spec icon={Milk} term="Volume" value="1L" data compact={!desktop} />
            <Spec icon={Snowflake} term="Servir" value="Trincando" compact={!desktop} />
            <Spec icon={Sparkles} term="Textura" value="Gaseificado" compact={!desktop} />
          </dl>
          {desktop && (
            <button
              type="button"
              onClick={onRitual}
              tabIndex={act === 2 ? 0 : -1}
              className="label group mt-7 inline-flex h-10 cursor-pointer items-center gap-2 border border-line px-3 text-muted transition-colors hover:border-fg/30 hover:text-fg"
            >
              Ver a ficha da noite
              <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-(--accent)" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </ActArticle>
      </div>
    </div>
  )
}

function ActLabel({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const opacity = useActWindow(progress, index)
  const act = ACTS[index]
  return (
    <motion.p style={{ opacity }} className="flex items-baseline gap-2.5 will-change-[opacity] [grid-area:1/1]">
      <span className="data text-xs text-(--accent) transition-colors duration-700">{act.n}</span>
      <span className="label text-fg/80">{act.title}</span>
    </motion.p>
  )
}

function ActArticle({ index, progress, interactive, children }: { index: number; progress: MotionValue<number>; interactive: boolean; children: ReactNode }) {
  const act = ACTS[index]
  const [a, b, c, d] = ACT_WINDOWS[index]
  const opacity = useActWindow(progress, index)
  const y = useTransform(progress, [a, b, c, d], [18, 0, 0, -18])

  return (
    <motion.article
      aria-labelledby={`ato-${act.n}-titulo`}
      style={{ opacity, y, pointerEvents: interactive ? 'auto' : 'none' }}
      className="will-change-[transform,opacity] [grid-area:1/1]"
    >
      <h3 id={`ato-${act.n}-titulo`} className="sr-only">
        Ato {act.n}: {act.title}, {act.time}
      </h3>
      <p className="max-w-[30ch] text-[0.9375rem] leading-snug text-fg/85 md:text-xl">{act.text}</p>
      {children}
    </motion.article>
  )
}

function Tag({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <li className="data inline-flex h-8 items-center gap-2 border border-line bg-ink/60 px-2.5 text-[0.6875rem] text-fg">
      {Icon && <Icon className="size-3.5 text-(--accent) transition-colors duration-700" strokeWidth={2} aria-hidden="true" />}
      {children}
    </li>
  )
}

function Spec({ icon: Icon, term, value, data = false, compact }: { icon: LucideIcon; term: string; value: string; data?: boolean; compact: boolean }) {
  return (
    <div className={compact ? 'flex flex-col gap-1.5 border border-line bg-ink/60 p-2.5' : 'flex items-center gap-4'}>
      <span className={`grid shrink-0 place-items-center border border-line text-(--accent) ${compact ? 'size-7' : 'size-11 bg-surface/60'}`}>
        <Icon className={compact ? 'size-3.5' : 'size-[1.125rem]'} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div>
        <dt className="label text-muted">{term}</dt>
        <dd className={data ? 'data text-sm text-fg' : 'font-display text-lg leading-tight text-fg uppercase'}>{value}</dd>
      </div>
    </div>
  )
}
