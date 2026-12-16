import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { EDITIONS, getEdition, type EditionId } from '../data/flavors'
import { EditionContext, type EditionState } from './edition-context'

/** Link direto para uma edição: ?edicao=02 (ou 2, ou o slug). */
function editionFromUrl(): EditionId | null {
  if (typeof window === 'undefined') return null
  const raw = new URLSearchParams(window.location.search).get('edicao')?.trim().toLowerCase()
  if (!raw) return null
  const match = EDITIONS.find((e) => e.id === raw.padStart(2, '0') || e.slug === raw)
  return match?.id ?? null
}

export function EditionProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<EditionId | null>(editionFromUrl)

  const select = useCallback((id: EditionId) => setActiveId(id), [])
  const clear = useCallback(() => setActiveId(null), [])
  const toggle = useCallback(
    (id: EditionId) => setActiveId((current) => (current === id ? null : id)),
    [],
  )

  // Esc volta para a visão geral.
  useEffect(() => {
    if (!activeId) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeId])

  const value = useMemo<EditionState>(
    () => ({ activeId, active: getEdition(activeId), toggle, select, clear }),
    [activeId, toggle, select, clear],
  )

  return <EditionContext.Provider value={value}>{children}</EditionContext.Provider>
}
