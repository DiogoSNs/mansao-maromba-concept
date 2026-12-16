import type { CSSProperties } from 'react'
import type { Edition } from '../../data/flavors'
import { BottleSvg } from './BottleSvg'
import { useProductImage } from './use-product-image'

interface BottleVisualProps {
  edition: Edition
  /** Dimensione pela altura (ex.: "h-full", "h-64"); a largura sai da proporção 1:3. */
  className?: string
  /** Cópias decorativas ficam fora da árvore de acessibilidade. */
  decorative?: boolean
  style?: CSSProperties
}

/**
 * Garrafa de 1L. Mostra o placeholder SVG e troca para `edition.image`
 * (public/produtos/<slug>.png) assim que o arquivo existir e carregar.
 */
export function BottleVisual({ edition, className = '', decorative = false, style }: BottleVisualProps) {
  const hasPhoto = useProductImage(edition.image)
  const label = decorative ? undefined : `Garrafa de 1L da edição ${edition.name}`
  // Quem passa "absolute"/"fixed" controla o posicionamento; senão a garrafa é o próprio contexto.
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'
  // Corpo preto some no #050505: contorno de luz + halo atrás, ambos estáticos.
  const rimLit = hasPhoto && edition.darkBody

  return (
    <div
      className={`${positioned} aspect-[1/3] ${className}`}
      style={{ '--b': edition.accent, ...style } as CSSProperties}
      aria-hidden={decorative || undefined}
    >
      {rimLit && <RimGlow />}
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
