import { useEffect } from 'react'
import { useLenis } from 'lenis/react'

/** Chave versionada: trocar o sufixo invalida as confirmações antigas. */
const STORAGE_KEY = 'mm_age_verified_v1'
const VALID_FOR_MS = 30 * 24 * 60 * 60 * 1000

/**
 * Leitura síncrona (vai direto no useState inicial): o primeiro render já sabe se o gate
 * aparece, sem piscar o site. Storage bloqueado conta como não verificado.
 */
export function isAgeVerified(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const at = Number(window.localStorage.getItem(STORAGE_KEY))
    return Number.isFinite(at) && at > 0 && Date.now() - at < VALID_FOR_MS
  } catch {
    return false
  }
}

export function rememberAgeVerified() {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()))
  } catch {
    // Sem storage o acesso segue liberado nesta visita; o gate volta na próxima.
  }
}

/** Trava a rolagem (Lenis + overflow nativo) enquanto `locked`; restaura ao soltar ou desmontar. */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis()
  useEffect(() => {
    if (!locked) return
    const { documentElement: html, body } = document
    const previous = [html.style.overflow, body.style.overflow]
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    lenis?.stop()
    return () => {
      html.style.overflow = previous[0]
      body.style.overflow = previous[1]
      lenis?.start()
    }
  }, [locked, lenis])
}
