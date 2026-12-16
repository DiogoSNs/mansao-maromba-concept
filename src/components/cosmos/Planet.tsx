import { useId } from 'react'

/**
 * Planeta escuro eclipsado: corpo quase preto com textura de crateras, sombra densa
 * do lado oposto à luz e borda retroiluminada em --glow (a cor da edição, com transição).
 * SVG estático: o pai o move com transform, nunca o repinta.
 */
export function Planet({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const id = (name: string) => `pl-${name}-${uid}`
  // Ponto de flare no limbo superior direito (-52°).
  const fx = 200 + 180 * Math.cos((-52 * Math.PI) / 180)
  const fy = 200 + 180 * Math.sin((-52 * Math.PI) / 180)

  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      {/* Halo de retroiluminação, mais forte atrás do limbo iluminado */}
      <div
        className="absolute -inset-[22%]"
        style={{
          background:
            'radial-gradient(closest-side, transparent 60%, color-mix(in oklab, var(--glow) 20%, transparent) 66%, color-mix(in oklab, var(--glow) 5%, transparent) 80%, transparent), radial-gradient(40% 40% at 74% 22%, color-mix(in oklab, var(--glow) 16%, transparent), transparent 70%)',
        }}
      />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <radialGradient id={id('body')} cx="70%" cy="24%" r="88%">
            <stop offset="0" stopColor="#2c2c32" />
            <stop offset="0.32" stopColor="#151519" />
            <stop offset="0.66" stopColor="#09090b" />
            <stop offset="1" stopColor="#050506" />
          </radialGradient>
          <filter id={id('noise')} x="0" y="0" width="1" height="1">
            <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="4" seed="7" />
            <feColorMatrix values="0 0 0 0 0.9  0 0 0 0 0.9  0 0 0 0 0.92  0 0 0 0.9 -0.32" />
          </filter>
          <radialGradient id={id('shade')} cx="72%" cy="22%" r="95%">
            <stop offset="0" stopColor="#050506" stopOpacity="0" />
            <stop offset="0.5" stopColor="#050506" stopOpacity="0.25" />
            <stop offset="0.85" stopColor="#050506" stopOpacity="0.92" />
          </radialGradient>
          <linearGradient id={id('rim')} x1="1" y1="0" x2="0.15" y2="0.95">
            <stop offset="0" style={{ stopColor: 'color-mix(in oklab, var(--glow) 55%, #ffffff)' }} />
            <stop offset="0.3" style={{ stopColor: 'var(--glow)', stopOpacity: 0.7 }} />
            <stop offset="0.62" style={{ stopColor: 'var(--glow)', stopOpacity: 0 }} />
          </linearGradient>
          <radialGradient id={id('flare')}>
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.2" style={{ stopColor: 'color-mix(in oklab, var(--glow) 40%, #ffffff)', stopOpacity: 0.55 }} />
            <stop offset="1" style={{ stopColor: 'var(--glow)', stopOpacity: 0 }} />
          </radialGradient>
          <clipPath id={id('clip')}>
            <circle cx="200" cy="200" r="180" />
          </clipPath>
        </defs>

        <circle cx="200" cy="200" r="180" fill={`url(#${id('body')})`} />
        <g clipPath={`url(#${id('clip')})`}>
          <rect width="400" height="400" filter={`url(#${id('noise')})`} opacity="0.32" />
          <circle cx="200" cy="200" r="180" fill={`url(#${id('shade')})`} />
        </g>
        <circle cx="200" cy="200" r="184" fill="none" stroke={`url(#${id('rim')})`} strokeWidth="10" opacity="0.22" />
        <circle cx="200" cy="200" r="180.6" fill="none" stroke={`url(#${id('rim')})`} strokeWidth="2.2" />
        <circle cx={fx} cy={fy} r="46" fill={`url(#${id('flare')})`} />
      </svg>
    </div>
  )
}
