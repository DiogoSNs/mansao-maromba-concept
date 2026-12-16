import { useEffect, useRef } from 'react'

/**
 * Céu noturno da página inteira, em Canvas 2D (fixo atrás de todo o conteúdo):
 * nebulosa na cor da edição ativa, três camadas de estrelas, poeira e fragmentos.
 *
 * - Parallax por camada seguindo o ponteiro (só com ponteiro fino).
 * - A velocidade do scroll (Lenis move a janela de verdade) estica as estrelas em traços.
 * - A cor da nebulosa interpola até o novo acento em ~1s.
 * - prefers-reduced-motion: um quadro estático, redesenhado só quando muda tamanho ou cor.
 * - Pausa quando a aba fica oculta.
 */

type RGB = [number, number, number]

interface Star {
  x: number // 0..1
  y: number // 0..1
  r: number
  a: number
  depth: number
  tw: number
  ph: number
  tint: string
}
interface Mote {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
}
interface Rock {
  x: number
  y: number
  size: number
  rot: number
  vr: number
  vx: number
  depth: number
  pts: [number, number][]
}
interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

const INK = '#050505'
const NIGHT_BLUE: RGB = [34, 40, 78]

function hexToRgb(hex: string): RGB {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** PRNG determinístico: o céu é o mesmo a cada visita. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rgba = ([r, g, b]: RGB, a: number) => `rgba(${r | 0},${g | 0},${b | 0},${a})`
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const wrap01 = (v: number) => ((v % 1) + 1) % 1

export function CosmicBackground({ accent }: { accent: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const accentRef = useRef(accent)
  const redrawRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    accentRef.current = accent
    redrawRef.current?.()
  }, [accent])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches

    const nebula = document.createElement('canvas')
    const nctx = nebula.getContext('2d')!

    let w = 0
    let h = 0
    let dpr = 1
    let stars: Star[] = []
    let motes: Mote[] = []
    let rocks: Rock[] = []
    let meteor: Meteor | null = null
    let nextMeteor = 4

    let color: RGB = hexToRgb(accentRef.current)
    let nebulaKey = ''

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let lastScroll = window.scrollY
    let vel = 0

    function seed() {
      const rand = mulberry32(947)
      const area = w * h
      const count = Math.min(460, Math.round(area / 3600))
      stars = Array.from({ length: count }, () => {
        const layer = rand()
        const depth = layer < 0.55 ? 0.25 : layer < 0.88 ? 0.55 : 1
        const warm = rand()
        return {
          x: rand(),
          y: rand(),
          r: depth === 1 ? 0.9 + rand() * 0.9 : depth === 0.55 ? 0.6 + rand() * 0.6 : 0.4 + rand() * 0.45,
          a: depth === 1 ? 0.75 + rand() * 0.25 : 0.25 + rand() * 0.5,
          depth,
          tw: 0.6 + rand() * 1.8,
          ph: rand() * Math.PI * 2,
          tint: warm < 0.08 ? '#ffd6aa' : warm < 0.3 ? '#c8dcff' : '#f5f5f7',
        }
      })
      motes = Array.from({ length: Math.round(count * 0.18) }, () => ({
        x: rand(),
        y: rand(),
        vx: (rand() - 0.5) * 0.004,
        vy: (rand() - 0.5) * 0.003,
        r: 0.6 + rand() * 1.6,
        a: 0.05 + rand() * 0.12,
      }))
      const rockCount = w < 768 ? 4 : 8
      rocks = Array.from({ length: rockCount }, () => {
        const sides = 7 + Math.floor(rand() * 4)
        const pts: [number, number][] = Array.from({ length: sides }, (_, i) => {
          const ang = (i / sides) * Math.PI * 2
          const rad = 0.65 + rand() * 0.35
          return [Math.cos(ang) * rad, Math.sin(ang) * rad]
        })
        return {
          x: rand(),
          y: rand(),
          size: 3 + rand() * (w < 768 ? 7 : 11),
          rot: rand() * Math.PI * 2,
          vr: (rand() - 0.5) * 0.25,
          vx: (rand() - 0.5) * 0.006,
          depth: 0.7 + rand() * 0.6,
          pts,
        }
      })
    }

    function resize() {
      const nw = window.innerWidth
      const nh = window.innerHeight
      const widthChanged = nw !== w
      w = nw
      h = nh
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      nebula.width = Math.max(1, Math.round(w / 6))
      nebula.height = Math.max(1, Math.round(h / 6))
      nebulaKey = ''
      // Coordenadas normalizadas: a barra de endereço do celular não embaralha o céu.
      if (widthChanged || !stars.length) seed()
    }

    function paintNebula(c: RGB) {
      const nw = nebula.width
      const nh = nebula.height
      nctx.globalCompositeOperation = 'source-over'
      nctx.fillStyle = INK
      nctx.fillRect(0, 0, nw, nh)
      nctx.globalCompositeOperation = 'lighter'
      const blob = (x: number, y: number, r: number, col: RGB, a: number) => {
        const g = nctx.createRadialGradient(x * nw, y * nh, 0, x * nw, y * nh, r * Math.max(nw, nh))
        g.addColorStop(0, rgba(col, a))
        g.addColorStop(0.5, rgba(col, a * 0.35))
        g.addColorStop(1, rgba(col, 0))
        nctx.fillStyle = g
        nctx.fillRect(0, 0, nw, nh)
      }
      const deep = mix(c, NIGHT_BLUE, 0.6)
      // Baixo de propósito: o chão continua lendo preto, a cor é só clima.
      blob(0.8, 0.14, 0.5, c, 0.085)
      blob(0.12, 0.8, 0.55, deep, 0.08)
      blob(0.5, 0.5, 0.36, c, 0.03)
      blob(0.3, 0.1, 0.35, NIGHT_BLUE, 0.09)
    }

    function draw(t: number, dt: number) {
      // Cor: aproxima do acento alvo (ou salta, sem movimento).
      const target = hexToRgb(accentRef.current)
      color = reduce ? target : mix(color, target, 1 - Math.exp(-dt * 3.2))
      const key = color.map((v) => Math.round(v)).join(',')
      if (key !== nebulaKey) {
        nebulaKey = key
        paintNebula(color)
      }

      // Ponteiro e velocidade do scroll, suavizados.
      const k = 1 - Math.exp(-dt * 2.4)
      mouse.x += (mouse.tx - mouse.x) * k
      mouse.y += (mouse.ty - mouse.y) * k
      const sy = window.scrollY
      const rawVel = reduce ? 0 : sy - lastScroll
      lastScroll = sy
      vel += (rawVel - vel) * (1 - Math.exp(-dt * 10))

      ctx!.fillStyle = INK
      ctx!.fillRect(0, 0, w, h)

      // Nebulosa: desenhada maior que a tela para ter folga de parallax.
      ctx!.imageSmoothingEnabled = true
      ctx!.drawImage(nebula, -w * 0.05 - mouse.x * 14, -h * 0.05 - mouse.y * 10, w * 1.1, h * 1.1)

      // Poeira cósmica: partículas largas e muito tênues na cor da edição.
      const dustCol = mix(color, [245, 245, 247], 0.5)
      for (const m of motes) {
        if (!reduce) {
          m.x = wrap01(m.x + m.vx * dt)
          m.y = wrap01(m.y + m.vy * dt)
        }
        const x = wrap01(m.x + mouse.x * 0.012) * w
        const y = wrap01(m.y - sy * 0.00004 + mouse.y * 0.01) * h
        ctx!.fillStyle = rgba(dustCol, m.a)
        ctx!.beginPath()
        ctx!.arc(x, y, m.r, 0, Math.PI * 2)
        ctx!.fill()
      }

      // Estrelas: três profundidades, cintilância e rastro de velocidade.
      // Cor fixa por estrela; a cintilância vai em globalAlpha (sem montar string por quadro).
      const streak = Math.max(-34, Math.min(34, vel * 1.1))
      for (const s of stars) {
        const x = wrap01(s.x + (mouse.x * 26 * s.depth) / w) * w
        const y = wrap01(s.y - (sy * 0.06 * s.depth) / h + (mouse.y * 16 * s.depth) / h) * h
        const twinkle = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * s.tw + s.ph)
        const alpha = s.a * twinkle
        const len = streak * s.depth
        ctx!.globalAlpha = alpha
        if (Math.abs(len) > 1.5) {
          ctx!.strokeStyle = s.tint
          ctx!.lineWidth = s.r * 1.2
          ctx!.beginPath()
          ctx!.moveTo(x, y)
          ctx!.lineTo(x, y + len)
          ctx!.stroke()
        } else if (s.r > 1.2) {
          ctx!.fillStyle = s.tint
          ctx!.fillRect(x - s.r, y - s.r, s.r * 2, s.r * 2)
          ctx!.globalAlpha = alpha * 0.1
          ctx!.fillRect(x - s.r * 3, y - s.r * 3, s.r * 6, s.r * 6)
        } else {
          ctx!.fillStyle = s.tint
          ctx!.fillRect(x - s.r / 2, y - s.r / 2, s.r, s.r)
        }
      }
      ctx!.globalAlpha = 1

      // Fragmentos/asteroides: silhuetas escuras com aresta iluminada.
      const edgeCol = mix(color, [245, 245, 247], 0.65)
      for (const r of rocks) {
        if (!reduce) {
          r.rot += r.vr * dt
          r.x = wrap01(r.x + r.vx * dt)
        }
        const x = wrap01(r.x + (mouse.x * 40 * r.depth) / w) * w
        const y = wrap01(r.y - (sy * 0.12 * r.depth) / h + (mouse.y * 24 * r.depth) / h) * h
        ctx!.save()
        ctx!.translate(x, y)
        ctx!.rotate(r.rot)
        ctx!.scale(r.size, r.size * 0.82)
        ctx!.beginPath()
        r.pts.forEach(([px, py], i) => (i ? ctx!.lineTo(px, py) : ctx!.moveTo(px, py)))
        ctx!.closePath()
        // Volume: luz vinda de cima à direita (a mesma do planeta), sombra densa do outro lado.
        const g = ctx!.createLinearGradient(0.8, -0.9, -0.7, 0.8)
        g.addColorStop(0, '#45454c')
        g.addColorStop(0.35, '#1d1d21')
        g.addColorStop(1, '#09090b')
        ctx!.fillStyle = g
        ctx!.fill()
        ctx!.lineWidth = 1.2 / r.size
        ctx!.strokeStyle = rgba(edgeCol, 0.1)
        ctx!.stroke()
        ctx!.restore()
      }

      // Estrela cadente rara.
      if (!reduce) {
        nextMeteor -= dt
        if (!meteor && nextMeteor <= 0) {
          meteor = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.35, vx: 900, vy: 340, life: 0 }
          nextMeteor = 7 + Math.random() * 9
        }
        if (meteor) {
          meteor.life += dt
          meteor.x += meteor.vx * dt
          meteor.y += meteor.vy * dt
          const fade = Math.max(0, 1 - meteor.life / 0.9)
          const g = ctx!.createLinearGradient(meteor.x, meteor.y, meteor.x - 120, meteor.y - 45)
          g.addColorStop(0, `rgba(245,245,247,${0.7 * fade})`)
          g.addColorStop(1, 'rgba(245,245,247,0)')
          ctx!.strokeStyle = g
          ctx!.lineWidth = 1.2
          ctx!.beginPath()
          ctx!.moveTo(meteor.x, meteor.y)
          ctx!.lineTo(meteor.x - 120, meteor.y - 45)
          ctx!.stroke()
          if (fade <= 0) meteor = null
        }
      }
    }

    resize()

    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      draw(now / 1000, dt)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (raf || reduce) return
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const staticFrame = () => draw(0, 1)
    redrawRef.current = reduce ? staticFrame : null

    const onResize = () => {
      resize()
      if (reduce) staticFrame()
    }
    const onPointer = (e: PointerEvent) => {
      mouse.tx = (e.clientX / w) * 2 - 1
      mouse.ty = (e.clientY / h) * 2 - 1
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    window.addEventListener('resize', onResize)
    if (finePointer && !reduce) window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    if (reduce) staticFrame()
    else start()

    return () => {
      stop()
      redrawRef.current = null
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
