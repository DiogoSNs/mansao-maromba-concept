import { EDITIONS, type Edition } from '../../data/flavors'

/**
 * Valores de `sizes` por contexto (a garrafa tem proporção 1:3: largura = altura / 3).
 * O srcset escolhe 300w ou 600w conforme a largura exibida e a densidade da tela.
 */
export const BOTTLE_SIZES = {
  /** Barra de edições: garrafa de ~4,6rem de altura. */
  chip: '32px',
  /** Órbita do hero e leque dos atos: até ~40% da altura da tela. */
  orbit: '(min-width: 768px) 14vh, 8vh',
  /** Destaque do hero e protagonista dos atos: até ~85% da altura da tela. */
  stage: '(min-width: 768px) 28vh, 16vh',
  /** Ficha da noite: 15rem / 30rem de altura. */
  sheet: '(min-width: 768px) 10rem, 5rem',
  /** Linha das seis na ficha geral. */
  lineup: '5.5rem',
} as const

const warmed = new Set<string>()

/**
 * Baixa e decodifica a foto que o palco vai pedir (mesmo srcset/sizes do destaque),
 * para a viagem da órbita ao centro não encontrar a garrafa vazia.
 */
export function prefetchBottle(edition: Edition) {
  if (warmed.has(edition.id) || typeof Image === 'undefined') return
  warmed.add(edition.id)
  const img = new Image()
  img.decoding = 'async'
  img.sizes = BOTTLE_SIZES.stage
  img.srcset = edition.imageSrcSet
  img.src = edition.image
}

/** Depois do load, com a rede ociosa, aquece as seis fotos do palco. */
export function prefetchStageWhenIdle() {
  if (typeof window === 'undefined') return () => {}
  let idle = 0
  let timer = 0
  const run = () => {
    const ric = window.requestIdleCallback
    if (ric) idle = ric(() => EDITIONS.forEach(prefetchBottle), { timeout: 4000 })
    else timer = window.setTimeout(() => EDITIONS.forEach(prefetchBottle), 1500)
  }
  if (document.readyState === 'complete') run()
  else window.addEventListener('load', run, { once: true })
  return () => {
    window.removeEventListener('load', run)
    if (idle) window.cancelIdleCallback(idle)
    window.clearTimeout(timer)
  }
}
