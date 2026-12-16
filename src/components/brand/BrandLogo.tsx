import type { CSSProperties } from 'react'

/**
 * Logo oficial (public/logo.svg e public/logo-simbolo.svg, gerados por
 * scripts/build-logo.py). Renderizada como máscara CSS sobre `currentColor`:
 * herda a cor do texto sem embutir os paths no bundle.
 */
const SOURCES = {
  /** Só o símbolo: alien + facões + ondas. */
  symbol: { src: '/logo-simbolo.svg', ratio: '561 / 539' },
  /** Logo empilhada completa: MANSÃO / símbolo / MAROMBA. */
  full: { src: '/logo.svg', ratio: '561 / 870' },
} as const

interface BrandLogoProps {
  variant: keyof typeof SOURCES
  /** Dimensione pela altura (ex.: "h-8"); a largura sai da proporção. */
  className?: string
  /** Nome acessível. Sem ele, a logo é decorativa (aria-hidden). */
  label?: string
}

export function BrandLogo({ variant, className = '', label }: BrandLogoProps) {
  const { src, ratio } = SOURCES[variant]
  const mask = `url(${src}) center / contain no-repeat`

  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ aspectRatio: ratio, mask, WebkitMask: mask } as CSSProperties}
    />
  )
}
