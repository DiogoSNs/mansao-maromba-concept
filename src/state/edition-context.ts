import { createContext, useContext } from 'react'
import type { Edition, EditionId } from '../data/flavors'

export interface EditionState {
  /** null = visão geral ("O de sempre"); id = modo destaque ("Pulseira da noite"). */
  activeId: EditionId | null
  active: Edition | null
  /** Seleciona a edição; selecionar a já ativa volta para a visão geral. */
  toggle: (id: EditionId) => void
  select: (id: EditionId) => void
  clear: () => void
}

export const EditionContext = createContext<EditionState | null>(null)

export function useEdition(): EditionState {
  const ctx = useContext(EditionContext)
  if (!ctx) throw new Error('useEdition precisa estar dentro de <EditionProvider>')
  return ctx
}
