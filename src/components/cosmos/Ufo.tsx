import { useId } from 'react'

/**
 * Disco voador metálico, discreto, com feixe de luz volumétrica.
 * O feixe pulsa só em opacidade e a nave flutua só em transform (CSS, fora da main thread).
 */
export function Ufo({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const id = (name: string) => `ufo-${name}-${uid}`
  const lights = [52, 74, 97, 120, 143, 166, 188]

  return (
    <div className={`ufo-hover ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 230" className="block h-auto w-full overflow-visible">
        <defs>
          <linearGradient id={id('beam')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'color-mix(in oklab, var(--glow) 30%, #dff3ff)', stopOpacity: 0.55 }} />
            <stop offset="0.55" style={{ stopColor: 'color-mix(in oklab, var(--glow) 30%, #dff3ff)', stopOpacity: 0.14 }} />
            <stop offset="1" stopColor="#dff3ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={id('dome')} cx="0.38" cy="0.28" r="0.8">
            <stop offset="0" stopColor="#e6f3ff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#7d97b0" stopOpacity="0.8" />
            <stop offset="1" stopColor="#141c26" />
          </radialGradient>
          <linearGradient id={id('hull')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b8c2cc" />
            <stop offset="0.38" stopColor="#4a525c" />
            <stop offset="1" stopColor="#111418" />
          </linearGradient>
          <radialGradient id={id('core')}>
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" style={{ stopColor: 'color-mix(in oklab, var(--glow) 35%, #dff3ff)' }} />
            <stop offset="1" stopColor="#dff3ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path className="ufo-beam" d="M100 74 L140 74 L214 230 L26 230 Z" fill={`url(#${id('beam')})`} />
        <ellipse cx="120" cy="64" rx="94" ry="19" fill={`url(#${id('hull')})`} />
        <ellipse cx="120" cy="59" rx="90" ry="12" fill="#cfd6dd" opacity="0.16" />
        <path d="M84 56 Q87 20 120 18 Q153 20 156 56 Z" fill={`url(#${id('dome')})`} />
        <path d="M96 30 Q104 22 116 21" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" fill="none" strokeLinecap="round" />
        {lights.map((x, i) => (
          <circle key={x} cx={x} cy={67 + Math.sin((i / (lights.length - 1)) * Math.PI) * 4} r="2.4" fill="#dff3ff" opacity="0.9" />
        ))}
        <ellipse cx="120" cy="80" rx="30" ry="7" fill={`url(#${id('core')})`} />
      </svg>
    </div>
  )
}
