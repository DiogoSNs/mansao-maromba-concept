import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { Edition } from '../../data/flavors'
import { BottleSvg } from './BottleSvg'

/**
 * Prioridade de rede da foto:
 * - priority: primeira dobra (órbita e destaque do hero), busca na frente de tudo;
 * - eager: visível logo, prioridade normal (barra de edições);
 * - lazy: abaixo da dobra (atos, ficha), só quando chega perto da tela.
 */
export type BottleLoad = 'priority' | 'eager' | 'lazy'

interface BottleVisualProps {
  edition: Edition
  /** Dimensione pela altura (ex.: "h-full", "h-64"); a largura sai da proporção 1:3. */
  className?: string
  /** Cópias decorativas ficam fora da árvore de acessibilidade. */
  decorative?: boolean
  style?: CSSProperties
  /** Largura exibida, para o srcset escolher entre 300w e 600w. Padrão: palco grande. */
  sizes?: string
  load?: BottleLoad
}

/** Fotos que falharam uma vez: as outras cópias vão direto para o placeholder. */
const failed = new Set<string>()

/**
 * Garrafa de 1L: foto WebP transparente (public/produtos/) dentro de uma caixa 1:3,
 * que reserva o espaço antes da foto chegar (sem layout shift). A foto entra com um
 * fade curto; já em cache, aparece direto. Se faltar ou falhar, vira o placeholder SVG.
 */
export function BottleVisual({
  edition,
  className = '',
  decorative = false,
  style,
  sizes = '(min-width: 768px) 30vh, 16vh',
  load = 'eager',
}: BottleVisualProps) {
  const [errored, setErrored] = useState<string | null>(null)
  const [loaded, setLoaded] = useState<string | null>(null)
  const img = useRef<HTMLImageElement>(null)
  const broken = errored === edition.image || failed.has(edition.image)
  const label = decorative ? undefined : `Garrafa de 1L da edição ${edition.name}`
  // Quem passa "absolute"/"fixed" controla o posicionamento; senão a garrafa é o próprio contexto.
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'
  // Corpo preto some no #050505: contorno de luz + halo atrás, ambos estáticos.
  const rimLit = !broken && edition.darkBody

  // Foto já decodificada (cache de memória): mostra antes do primeiro paint, sem fade.
  useLayoutEffect(() => {
    const el = img.current
    if (el?.complete && el.naturalWidth > 0) setLoaded(edition.image)
  }, [edition.image])

  return (
    <div
      className={`${positioned} aspect-[1/3] ${className}`}
      style={{ '--b': edition.accent, ...style } as CSSProperties}
      aria-hidden={decorative || undefined}
    >
      {rimLit && <RimGlow />}
      <div className="relative z-[1] h-full w-full">
        {broken ? (
          <BottleSvg edition={edition} title={label} />
        ) : (
          <img
            ref={img}
            src={edition.image}
            srcSet={edition.imageSrcSet}
            sizes={sizes}
            width={600}
            height={1800}
            alt={label ?? ''}
            loading={load === 'lazy' ? 'lazy' : 'eager'}
            fetchPriority={load === 'priority' ? 'high' : 'auto'}
            decoding="async"
            draggable={false}
            onLoad={() => setLoaded(edition.image)}
            onError={() => {
              failed.add(edition.image)
              setErrored(edition.image)
            }}
            className={`block h-full w-full object-contain transition-opacity duration-500 ${
              loaded === edition.image ? 'opacity-100' : 'opacity-0'
            }`}
            style={rimLit ? { filter: RIM_FILTER } : undefined}
          />
        )}
      </div>
    </div>
  )
}

const RIM_FILTER =
  'drop-shadow(0 0 1px rgb(245 245 247 / 0.42)) drop-shadow(0 0 4px color-mix(in srgb, var(--b) 20%, transparent))'

/** Halo contido colado ao corpo das garrafas pretas: preserva leitura sem virar mancha luminosa. */
function RimGlow() {
  return (
    <div
      className="pointer-events-none absolute inset-x-[-10%] inset-y-[8%] z-0"
      style={{
        background:
          'radial-gradient(40% 38% at 50% 56%, rgb(245 245 247 / 0.06), transparent 68%), radial-gradient(closest-side, color-mix(in srgb, var(--b) 9%, transparent), transparent 70%)',
      }}
      aria-hidden="true"
    />
  )
}
