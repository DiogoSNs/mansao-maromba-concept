import type { CSSProperties } from 'react'
import type { Edition } from '../../data/flavors'
import { BottleSvg } from './BottleSvg'
import { useProductImage } from './use-product-image'

interface BottleVisualProps {
  edition: Edition
  /** Dimensione pela altura (ex.: "h-full", "h-64"); a largura sai da proporção 1:3. */
  className?: string
  /** Pulseira laçada no gargalo (modo destaque). */
  banded?: boolean
  /** Cópias decorativas ficam fora da árvore de acessibilidade. */
  decorative?: boolean
  style?: CSSProperties
}

/**
 * Garrafa de 1L. Mostra o placeholder SVG e troca para `edition.image`
 * (public/produtos/<slug>.png) assim que o arquivo existir e carregar.
 */
export function BottleVisual({ edition, className = '', banded = false, decorative = false, style }: BottleVisualProps) {
  const hasPhoto = useProductImage(edition.image)
  const label = decorative ? undefined : `Garrafa de 1L da edição ${edition.name}`
  // Quem passa "absolute"/"fixed" controla o posicionamento; senão a garrafa é o próprio contexto.
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'
  const band = hasPhoto ? PHOTO_BAND : SVG_BAND
  // Corpo preto some no #050505: contorno de luz + halo atrás, ambos estáticos.
  const rimLit = hasPhoto && edition.darkBody

  return (
    <div
      className={`${positioned} aspect-[1/3] ${className}`}
      style={{ '--b': edition.accent, ...style } as CSSProperties}
      aria-hidden={decorative || undefined}
    >
      {rimLit && <RimGlow />}
      {banded && <NeckBand side="back" g={band} />}
      <div className="relative z-[1] h-full w-full">
        {hasPhoto ? (
          <img
            src={edition.image}
            alt={label ?? ''}
            className="block h-full w-full object-contain"
            style={rimLit ? { filter: RIM_FILTER } : undefined}
            draggable={false}
            decoding="async"
          />
        ) : (
          <BottleSvg edition={edition} title={label} />
        )}
      </div>
      {banded && <NeckBand side="front" g={band} />}
    </div>
  )
}

const RIM_FILTER =
  'drop-shadow(0 0 1px rgb(245 245 247 / 0.5)) drop-shadow(0 0 12px color-mix(in srgb, var(--b) 32%, transparent))'

/** Halo atrás da garrafa: núcleo claro na altura do corpo e uma auréola na cor da edição. */
function RimGlow() {
  return (
    <div
      className="pointer-events-none absolute inset-x-[-30%] inset-y-[4%] z-0"
      style={{
        background:
          'radial-gradient(42% 40% at 50% 56%, rgb(245 245 247 / 0.13), transparent 72%), radial-gradient(closest-side, color-mix(in srgb, var(--b) 20%, transparent), transparent)',
      }}
      aria-hidden="true"
    />
  )
}

/** Geometria da pulseira no sistema 120×360 da garrafa. */
interface BandGeometry {
  cx: number
  cy: number
  rx: number
  ry: number
  stroke: number
  angle: number
}

/** Placeholder SVG: gargalo fino em x 48–72. */
const SVG_BAND: BandGeometry = { cx: 60, cy: 62, rx: 17, ry: 5.5, stroke: 9, angle: -8 }
/**
 * Fotos normalizadas (PET 1L, tampa larga): a tampa termina a ~15% da altura e o
 * recuo logo abaixo fica em x 32–88, y ~57. O laço abraça esse recuo, bem acima do
 * texto "Explosão Extraterrestre" (~36% da altura).
 */
const PHOTO_BAND: BandGeometry = { cx: 60, cy: 59, rx: 29.5, ry: 4.5, stroke: 8, angle: -4 }

/**
 * Pulseira laçada logo abaixo da tampa. A metade de trás passa atrás da garrafa;
 * a da frente e o rabicho cortado passam na frente.
 */
function NeckBand({ side, g }: { side: 'back' | 'front'; g: BandGeometry }) {
  const { cx, cy, rx, ry, stroke, angle } = g
  const l = cx - rx
  const r = cx + rx
  const k = stroke / 9 // rabicho proporcional à espessura
  const tail = [
    [r - 5 * k, cy - 2 * k],
    [r + 31 * k, cy + 5 * k],
    [r + 23 * k, cy + 10.5 * k],
    [r + 29 * k, cy + 17 * k],
    [r - 6 * k, cy + 8 * k],
  ]
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(' ')

  return (
    <svg
      viewBox="0 0 120 360"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${side === 'back' ? 'z-0' : 'z-[2]'}`}
      aria-hidden="true"
    >
      <g transform={`rotate(${angle} ${cx} ${cy})`}>
        {side === 'back' ? (
          <path
            d={`M${l} ${cy} A${rx} ${ry} 0 0 1 ${r} ${cy}`}
            fill="none"
            strokeWidth={stroke}
            style={{ stroke: 'color-mix(in oklab, var(--b) 55%, #050505)' }}
          />
        ) : (
          <>
            <path d={`${tail} Z`} style={{ fill: 'color-mix(in oklab, var(--b) 85%, #050505)' }} />
            <path d={`M${l} ${cy} A${rx} ${ry} 0 0 0 ${r} ${cy}`} fill="none" strokeWidth={stroke} style={{ stroke: 'var(--b)' }} />
            <path
              d={`M${l + 2} ${cy + stroke * 0.28} A${rx - 2} ${ry - 1.5} 0 0 0 ${r - 2} ${cy + stroke * 0.28}`}
              fill="none"
              strokeWidth="0.8"
              stroke="rgb(5 5 5 / 0.35)"
              strokeDasharray="1 2"
            />
          </>
        )}
      </g>
    </svg>
  )
}
