import { useEffect, useState } from 'react'

type Status = 'ok' | 'missing'

const status = new Map<string, Status>()
const pending = new Map<string, Promise<Status>>()

/** Testa uma vez por caminho se a foto existe; o resultado é compartilhado por todas as garrafas. */
function probe(src: string): Promise<Status> {
  const known = status.get(src)
  if (known) return Promise.resolve(known)
  let p = pending.get(src)
  if (!p) {
    p = new Promise<Status>((resolve) => {
      const img = new Image()
      img.decoding = 'async'
      // O dev server do Vite responde HTML para arquivo ausente: a decodificação falha e cai no SVG.
      img.onload = () => resolve(img.naturalWidth > 0 ? 'ok' : 'missing')
      img.onerror = () => resolve('missing')
      img.src = src
    }).then((s) => {
      status.set(src, s)
      pending.delete(src)
      return s
    })
    pending.set(src, p)
  }
  return p
}

/** true quando a foto PNG existe e carregou; até lá, o placeholder SVG fica na tela. */
export function useProductImage(src: string): boolean {
  const [result, setResult] = useState<{ src: string; ok: boolean } | null>(null)

  useEffect(() => {
    let alive = true
    probe(src).then((s) => {
      if (alive) setResult({ src, ok: s === 'ok' })
    })
    return () => {
      alive = false
    }
  }, [src])

  if (result?.src === src) return result.ok
  return status.get(src) === 'ok'
}
