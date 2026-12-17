import { useSyncExternalStore } from 'react'

/** Lê uma media query e re-renderiza só quando ela muda. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', notify)
      return () => mql.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Mesmo critério do variant `wide` (index.css): 768px+ e tela não muito em pé. */
export const useIsDesktop = () => useMediaQuery('(min-width: 768px) and (min-aspect-ratio: 4/5)')
