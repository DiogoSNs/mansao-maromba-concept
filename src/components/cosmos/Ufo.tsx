/**
 * Disco voador metálico fotorrealista (/cosmos/ufo.webp com casco opaco e feixe
 * volumétrico translúcido em canal alpha real). Flutua só em transform via CSS.
 */
export function Ufo({ className = '' }: { className?: string }) {
  return (
    <div className={`ufo-hover will-change-transform ${className}`} aria-hidden="true">
      <img
        src="/cosmos/ufo.webp"
        alt=""
        width={680}
        height={452}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="block h-auto w-full object-contain select-none"
      />
    </div>
  )
}
