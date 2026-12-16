import { ACT_FOCUS, ACTS } from './acts-data'

/**
 * Navegação para um ato a partir de qualquer lugar (navbar, rail, bento).
 * A seção se registra ao montar; o alvo é calculado na hora, então resize não quebra nada.
 */
let section: HTMLElement | null = null
let staticMode = false

export function registerActsSection(el: HTMLElement | null, isStatic: boolean) {
  section = el
  staticMode = isStatic
  return () => {
    if (section === el) section = null
  }
}

/** Posição de scroll (px) em que o ato `index` está composto; null antes da seção montar. */
export function actScrollTarget(index: number): number | null {
  if (!section) return null
  if (staticMode) {
    const el = document.getElementById(`ato-${ACTS[index].n}`)
    return el ? el.getBoundingClientRect().top + window.scrollY : null
  }
  const rect = section.getBoundingClientRect()
  const top = rect.top + window.scrollY
  // Progresso medido de "topo na base da tela" a "fim na base da tela": faixa = altura da seção.
  return top - window.innerHeight + ACT_FOCUS[index] * rect.height
}
