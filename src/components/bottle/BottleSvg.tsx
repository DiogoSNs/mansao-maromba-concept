import { useId } from 'react'
import { serial, type Edition } from '../../data/flavors'

/**
 * Placeholder estilizado da garrafa de 1L. viewBox 120×360 (proporção 1:3), a mesma
 * proporção esperada das fotos PNG, para a troca não mexer no layout.
 * Cores vêm de --b (cor da edição) definida no wrapper.
 */

const GLASS =
  'M48 40 H72 V92 C72 112 110 122 110 166 V340 Q110 356 94 356 H26 Q10 356 10 340 V166 C10 122 48 112 48 92 Z'

const mix = (pct: number) => `color-mix(in oklab, var(--b) ${pct}%, #050505)`

export function BottleSvg({ edition, title }: { edition: Edition; title?: string }) {
  const uid = useId().replace(/:/g, '')
  const liquid = `liq-${uid}`
  const clip = `clip-${uid}`
  const shade = `shade-${uid}`

  return (
    <svg
      viewBox="0 0 120 360"
      className="block h-full w-full overflow-visible"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={liquid} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: mix(22) }} />
          <stop offset="0.38" style={{ stopColor: mix(62) }} />
          <stop offset="0.55" style={{ stopColor: mix(48) }} />
          <stop offset="1" style={{ stopColor: mix(14) }} />
        </linearGradient>
        <linearGradient id={shade} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.7" stopColor="#050505" stopOpacity="0" />
          <stop offset="1" stopColor="#050505" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={GLASS} />
        </clipPath>
      </defs>

      {/* Tampa com ranhuras */}
      <rect x="44" y="4" width="32" height="31" rx="3" fill="#141417" stroke="rgb(255 255 255 / 0.14)" />
      {[50, 55, 60, 65, 70].map((x) => (
        <line key={x} x1={x} x2={x} y1="9" y2="30" stroke="rgb(255 255 255 / 0.07)" strokeWidth="1.5" />
      ))}
      <rect x="46" y="33" width="28" height="7" fill="#1c1c20" />

      <g clipPath={`url(#${clip})`}>
        {/* Vidro vazio no gargalo */}
        <rect x="0" y="40" width="120" height="40" fill="rgb(255 255 255 / 0.05)" />
        {/* Líquido */}
        <rect x="0" y="78" width="120" height="290" fill={`url(#${liquid})`} />
        <rect x="0" y="78" width="120" height="1.5" style={{ fill: mix(90) }} />
        {/* Rótulo */}
        <rect x="0" y="196" width="120" height="102" fill="#050505" />
        <rect x="0" y="196" width="120" height="5" style={{ fill: 'var(--b)' }} />
        <rect x="0" y="293" width="120" height="5" style={{ fill: 'var(--b)' }} />
        <text x="60" y="238" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="22" fill="#F5F5F7" letterSpacing="0.5">
          MANSÃO
        </text>
        <text x="60" y="262" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="22" style={{ fill: 'var(--b)' }} letterSpacing="0.5">
          MAROMBA
        </text>
        <text x="60" y="282" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#A1A1AA" letterSpacing="1">
          {`Nº ${serial(edition)} · 1L`}
        </text>
        {/* Sombra da base e reflexos */}
        <rect x="0" y="40" width="120" height="320" fill={`url(#${shade})`} />
        <rect x="19" y="124" width="5" height="206" rx="2.5" fill="rgb(255 255 255 / 0.2)" />
        <rect x="28" y="134" width="1.6" height="180" rx="0.8" fill="rgb(255 255 255 / 0.1)" />
        <path d="M52 96 C52 112 30 118 22 140" stroke="rgb(255 255 255 / 0.18)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      <path d={GLASS} fill="none" stroke="rgb(255 255 255 / 0.16)" strokeWidth="1" />
    </svg>
  )
}
