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

  // Esc volta para a visão geral; ← → trocam de edição no modo destaque.
  useEffect(() => {
    if (!activeId) return
    const onKey = (e: KeyboardEvent) => {
      // Um controle já tratou a tecla (barra de edições, trilho dos atos).
      if (e.defaultPrevented) return
      if (e.key === 'Escape') {
        setActiveId(null)
        return
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      const index = EDITIONS.findIndex((ed) => ed.id === activeId)
      const step = e.key === 'ArrowRight' ? 1 : -1
      setActiveId(EDITIONS[(index + step + EDITIONS.length) % EDITIONS.length].id)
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
