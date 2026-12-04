// Procedural textures drawn on <canvas>, cached by key. No image downloads.
// Every pattern here is drawn from what is visible in the reference photos.

import * as THREE from 'three'

const cache = new Map<string, THREE.CanvasTexture>()

// Deterministic pseudo-random numbers so textures are identical on every load.
export const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

function make(key: string, w: number, h: number, draw: Draw, opts: { repeat?: [number, number]; srgb?: boolean } = {}) {
  const hit = cache.get(key)
  if (hit) return hit
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(canvas)
  if (opts.srgb !== false) tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  if (opts.repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(opts.repeat[0], opts.repeat[1])
  }
  cache.set(key, tex)
  return tex
}

const noise = (ctx: CanvasRenderingContext2D, w: number, h: number, amount: number, seed = 1, alpha = 0.08) => {
  const r = rng(seed)
  for (let i = 0; i < amount; i++) {
    const v = r() > 0.5 ? 255 : 0
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * r()})`
    ctx.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2)
  }
}

// ---------------------------------------------------------------- canvas
const CANVAS_BASE = '#E8DAC0'
const STRAP = '#B8925F' // tan strap / binding seen around windows and seams
const MESH = '#8E8676'

const weave = (ctx: CanvasRenderingContext2D, w: number, h: number, seed: number) => {
  ctx.fillStyle = CANVAS_BASE
  ctx.fillRect(0, 0, w, h)
  // faint horizontal and vertical weave
  ctx.globalAlpha = 0.05
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = y % 6 ? '#ffffff' : '#7a6a50'
    ctx.fillRect(0, y, w, 1)
  }
  ctx.globalAlpha = 1
  noise(ctx, w, h, w * h * 0.04, seed, 0.07)
  // soft creases
  const r = rng(seed + 7)
  for (let i = 0; i < 18; i++) {
    const x = r() * w
    const g = ctx.createLinearGradient(x - 30, 0, x + 30, 0)
    g.addColorStop(0, 'rgba(120,100,70,0)')
    g.addColorStop(0.5, `rgba(120,100,70,${0.04 + r() * 0.05})`)
    g.addColorStop(1, 'rgba(120,100,70,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - 30, 0, 60, h)
  }
}

const gridWindow = (ctx: CanvasRenderingContext2D, x: number, y: number, ww: number, wh: number, cols = 3, rows = 3, flap = true) => {
  // mesh / clear pane
  ctx.fillStyle = MESH
  ctx.globalAlpha = 0.55
  ctx.fillRect(x, y, ww, wh)
  ctx.globalAlpha = 1
  // pale cross-light
  const g = ctx.createLinearGradient(x, y, x + ww, y + wh)
  g.addColorStop(0, 'rgba(255,250,235,0.35)')
  g.addColorStop(1, 'rgba(255,250,235,0.05)')
  ctx.fillStyle = g
  ctx.fillRect(x, y, ww, wh)
  // tan strap mullions
  ctx.strokeStyle = STRAP
  ctx.lineWidth = Math.max(4, ww * 0.03)
  for (let i = 1; i < cols; i++) {
    ctx.beginPath(); ctx.moveTo(x + (ww * i) / cols, y); ctx.lineTo(x + (ww * i) / cols, y + wh); ctx.stroke()
  }
  for (let j = 1; j < rows; j++) {
    ctx.beginPath(); ctx.moveTo(x, y + (wh * j) / rows); ctx.lineTo(x + ww, y + (wh * j) / rows); ctx.stroke()
  }
  ctx.lineWidth = Math.max(8, ww * 0.05)
  ctx.strokeRect(x, y, ww, wh)
  if (flap) {
    // rolled window flap tied above the window
    ctx.fillStyle = '#D8C6A6'
    ctx.fillRect(x - 6, y - wh * 0.13, ww + 12, wh * 0.1)
    ctx.fillStyle = 'rgba(90,70,40,0.25)'
    ctx.fillRect(x - 6, y - wh * 0.04, ww + 12, 4)
  }
}

const seam = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) => {
  ctx.strokeStyle = 'rgba(150,120,80,0.35)'
  ctx.lineWidth = 3
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(x1 + 2, y1 + 2); ctx.lineTo(x2 + 2, y2 + 2); ctx.stroke()
}

// A wall panel: `windows` grid windows spread across the width.
export const wallTexture = (windows: number, aspect: number, kind: 'side' | 'back' | 'door') =>
  make(`wall-${kind}-${windows}-${aspect.toFixed(2)}`, 1024, Math.round(1024 / aspect), (ctx, w, h) => {
    weave(ctx, w, h, windows * 13 + (kind === 'back' ? 3 : 0))
    // bottom binding where the wall meets the floor tub
    ctx.fillStyle = 'rgba(160,130,90,0.35)'
    ctx.fillRect(0, h - 14, w, 14)
    const slots = kind === 'door' ? 2 : windows
    for (let i = 0; i < slots; i++) {
      const cw = w / slots
      const ww = cw * (kind === 'back' ? 0.5 : 0.56)
      const wh = h * 0.42
      let x = cw * i + (cw - ww) / 2
      if (kind === 'door') x = i === 0 ? w * 0.06 : w - w * 0.06 - ww * 0.7
      gridWindow(ctx, x, h * 0.18, kind === 'door' ? ww * 0.7 : ww, wh, 3, 3)
      if (i < slots - 1 && kind !== 'door') seam(ctx, cw * (i + 1), 0, cw * (i + 1), h)
    }
    if (kind === 'door') {
      // central zip door, tan, as on the front of ec-group.jpg tents
      const dw = w * 0.34
      const dx = (w - dw) / 2
      ctx.fillStyle = '#C9A877'
      ctx.beginPath()
      ctx.moveTo(dx, h)
      ctx.lineTo(dx, h * 0.16)
      ctx.quadraticCurveTo(w / 2, h * 0.04, dx + dw, h * 0.16)
      ctx.lineTo(dx + dw, h)
      ctx.fill()
      ctx.strokeStyle = '#8D6B42'
      ctx.lineWidth = 6
      ctx.stroke()
      seam(ctx, w / 2, h * 0.1, w / 2, h)
    }
  })

export const roofTexture = (skylights: number) =>
  make(`roof-${skylights}`, 1024, 512, (ctx, w, h) => {
    weave(ctx, w, h, 91 + skylights)
    for (let i = 1; i < 4; i++) seam(ctx, (w * i) / 4, 0, (w * i) / 4, h)
    for (let i = 0; i < skylights; i++) {
      const cw = w / skylights
      gridWindow(ctx, cw * i + cw * 0.3, h * 0.34, cw * 0.4, h * 0.4, 2, 1, false)
    }
  })

export const plainCanvasTexture = () => make('canvas-plain', 512, 512, (ctx, w, h) => weave(ctx, w, h, 5), { repeat: [2, 2] })

export const beamTexture = () =>
  make('beam', 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#D9C39C'
    ctx.fillRect(0, 0, w, h)
    noise(ctx, w, h, 3000, 9, 0.08)
    ctx.fillStyle = 'rgba(140,110,70,0.25)'
    ctx.fillRect(0, h / 2 - 1, w, 2)
  }, { repeat: [10, 1] })

// ---------------------------------------------------------------- textiles
export const shagAlphaTexture = (seed = 3) =>
  make(`shag-alpha-${seed}`, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, w, h)
    const r = rng(seed)
    // fibre tufts: bright centres fading out, so higher shells keep fewer pixels
    for (let i = 0; i < 5200; i++) {
      const x = r() * w
      const y = r() * h
      const rad = 3 + r() * 6
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
      const v = Math.floor(150 + r() * 105)
      g.addColorStop(0, `rgb(${v},${v},${v})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2)
    }
  }, { repeat: [3, 2.4], srgb: false })

export const shagColourTexture = (base: string, tip: string, seed = 4) =>
  make(`shag-col-${base}-${tip}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    const r = rng(seed)
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = r() > 0.5 ? tip : base
      ctx.globalAlpha = 0.25 + r() * 0.5
      ctx.fillRect(r() * w, r() * h, 2, 2 + r() * 4)
    }
    ctx.globalAlpha = 1
  }, { repeat: [4, 3] })

export const ginghamTexture = (a = '#8E2B22', b = '#F1E6D8') =>
  make(`gingham-${a}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = b
    ctx.fillRect(0, 0, w, h)
    const s = 16
    ctx.globalAlpha = 0.55
    ctx.fillStyle = a
    for (let x = 0; x < w; x += s * 2) ctx.fillRect(x, 0, s, h)
    for (let y = 0; y < h; y += s * 2) ctx.fillRect(0, y, w, s)
    ctx.globalAlpha = 1
    noise(ctx, w, h, 4000, 2, 0.08)
  }, { repeat: [8, 6] })

export const groundsheetTexture = () =>
  make('groundsheet', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#26332B'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'
    for (let i = 0; i < w; i += 6) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke() }
    for (let i = 0; i < h; i += 6) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke() }
    noise(ctx, w, h, 6000, 12, 0.07)
  }, { repeat: [4, 4] })

const leafShape = (ctx: CanvasRenderingContext2D, x: number, y: number, len: number, rot: number, col: string) => {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.fillStyle = col
  ctx.beginPath()
  ctx.moveTo(0, -len / 2)
  ctx.quadraticCurveTo(len * 0.35, 0, 0, len / 2)
  ctx.quadraticCurveTo(-len * 0.35, 0, 0, -len / 2)
  ctx.fill()
  ctx.restore()
}

// Cushion prints from the photos. `accent` is the chosen cushion colour.
export const patternTexture = (pattern: string, accent: string) =>
  make(`pattern-${pattern}-${accent}`, 512, 512, (ctx, w, h) => {
    const r = rng(pattern.length * 17 + accent.length)
    if (pattern === 'leaf') {
      // white ground with scattered leaves in the accent colour (ec-spring.jpg)
      ctx.fillStyle = '#F7F3EE'; ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 46; i++) leafShape(ctx, r() * w, r() * h, 40 + r() * 40, r() * Math.PI * 2, r() > 0.25 ? accent : '#3B3B3B')
    } else if (pattern === 'floral') {
      // multicolour watercolour roses on white (ec-pink.jpg)
      ctx.fillStyle = '#F8F4F1'; ctx.fillRect(0, 0, w, h)
      const cols = [accent, '#E2425B', '#F39AB6', '#7FB0D9', '#8BBF7A', '#F2C14E']
      for (let i = 0; i < 90; i++) {
        ctx.globalAlpha = 0.65
        ctx.fillStyle = cols[Math.floor(r() * cols.length)]
        ctx.beginPath(); ctx.arc(r() * w, r() * h, 8 + r() * 22, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1
      for (let i = 0; i < 40; i++) leafShape(ctx, r() * w, r() * h, 26, r() * 6, '#6E9A5B')
    } else if (pattern === 'chain') {
      // gold chain-link print on cream, with an accent band (ec-fall-setup.jpg)
      ctx.fillStyle = '#F6F1E7'; ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = '#B08A3E'; ctx.lineWidth = 7
      for (let i = 0; i < 26; i++) {
        ctx.beginPath(); ctx.ellipse(r() * w, r() * h, 26, 13, r() * 3, 0, Math.PI * 2); ctx.stroke()
      }
      ctx.strokeStyle = '#2E3B6E'; ctx.lineWidth = 3
      for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(r() * w, r() * h, 10, 0, 4); ctx.stroke() }
      ctx.fillStyle = accent; ctx.fillRect(0, 0, w * 0.32, h)
    } else if (pattern === 'blue-leaf') {
      ctx.fillStyle = '#F4F6FA'; ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 9; i++) leafShape(ctx, r() * w, r() * h, 140 + r() * 120, r() * 6, i % 2 ? '#1E3F8F' : '#5C86C9')
    } else if (pattern === 'sunflower') {
      ctx.fillStyle = '#1E1F22'; ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 14; i++) {
        const x = r() * w, y = r() * h, rad = 26 + r() * 24
        ctx.fillStyle = i % 3 ? '#F2C318' : '#C8478B'
        for (let p = 0; p < 12; p++) leafShape(ctx, x + Math.cos(p) * rad * 0.7, y + Math.sin(p) * rad * 0.7, rad * 0.8, p + Math.PI / 2, ctx.fillStyle as string)
        ctx.fillStyle = '#4A2C12'; ctx.beginPath(); ctx.arc(x, y, rad * 0.35, 0, 7); ctx.fill()
      }
    } else {
      ctx.fillStyle = accent; ctx.fillRect(0, 0, w, h)
    }
    noise(ctx, w, h, 9000, 31, 0.06)
  })

// Botanical duvet print (white with blue and orange tropical leaves, ec-fall-setup.jpg).
export const botanicalTexture = () =>
  make('botanical', 1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#F4EFE6'; ctx.fillRect(0, 0, w, h)
    const r = rng(77)
    const cols = ['#24418F', '#3E6FB8', '#E06A2C', '#F09A3E', '#6E9A5B', '#A9C3D9']
    for (let i = 0; i < 70; i++) leafShape(ctx, r() * w, r() * h, 70 + r() * 110, r() * 6.3, cols[Math.floor(r() * cols.length)])
    noise(ctx, w, h, 20000, 4, 0.05)
  }, { repeat: [1, 1] })

export const quiltTexture = (base: string) =>
  make(`quilt-${base}`, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 2
    // crinkled quilting
    const r = rng(base.length * 3)
    for (let i = 0; i < 160; i++) {
      ctx.beginPath()
      const x = r() * w, y = r() * h
      ctx.moveTo(x, y); ctx.quadraticCurveTo(x + r() * 40 - 20, y + r() * 40 - 20, x + r() * 60 - 30, y + r() * 60 - 30)
      ctx.stroke()
    }
    noise(ctx, w, h, 12000, 8, 0.06)
  }, { repeat: [2, 2] })

export const fleeceTexture = (base: string) =>
  make(`fleece-${base}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h)
    noise(ctx, w, h, 14000, 21, 0.12)
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'
    for (let y = 0; y < h; y += 10) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + 3); ctx.stroke() }
  }, { repeat: [3, 3] })

export const wovenTexture = () =>
  make('woven', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5A3E22'; ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        const even = ((x + y) / 16) % 2 === 0
        const g = ctx.createLinearGradient(x, y, even ? x + 16 : x, even ? y : y + 16)
        g.addColorStop(0, '#7A5530'); g.addColorStop(0.5, '#A87C4A'); g.addColorStop(1, '#6B4826')
        ctx.fillStyle = g
        ctx.fillRect(x + 1, y + 1, 14, 14)
      }
    }
  }, { repeat: [3, 2] })

export const letterBoardTexture = (text: string) =>
  make(`letters-${text}`, 512, 640, (ctx, w, h) => {
    ctx.fillStyle = '#18191B'; ctx.fillRect(0, 0, w, h)
    // felt grooves
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2
    for (let y = 8; y < h; y += 14) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke() }
    ctx.fillStyle = '#F2F0EA'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const words = text.toUpperCase().split(/\s+/).filter(Boolean)
    const lines: string[] = []
    let cur = ''
    for (const wd of words) {
      if ((cur + ' ' + wd).trim().length > 11) { if (cur) lines.push(cur); cur = wd } else cur = (cur + ' ' + wd).trim()
    }
    if (cur) lines.push(cur)
    const size = lines.length > 4 ? 52 : 64
    ctx.font = `600 ${size}px "Courier New", monospace`
    const start = h / 2 - ((lines.length - 1) * size * 1.25) / 2
    lines.slice(0, 6).forEach((ln, i) => ctx.fillText(ln, w / 2, start + i * size * 1.25))
  })

export const groundTexture = (evening: boolean) =>
  make(`ground-${evening}`, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#7A6648'; ctx.fillRect(0, 0, w, h)
    const r = rng(55)
    // dry soil, grass tufts and fallen leaves as in ec-spring.jpg / ec-fall-setup.jpg
    for (let i = 0; i < 900; i++) {
      ctx.globalAlpha = 0.5
      ctx.fillStyle = ['#6A5638', '#8B7553', '#5E6B3A', '#9C8360', '#4F5A30'][Math.floor(r() * 5)]
      ctx.beginPath(); ctx.ellipse(r() * w, r() * h, 3 + r() * 9, 2 + r() * 5, r() * 3, 0, Math.PI * 2); ctx.fill()
    }
    ctx.globalAlpha = 1
    for (let i = 0; i < 220; i++) leafShape(ctx, r() * w, r() * h, 8 + r() * 10, r() * 6, ['#A57C45', '#8A6233', '#C2A06A', '#6B7A3F'][Math.floor(r() * 4)])
    noise(ctx, w, h, 20000, 6, 0.1)
  }, { repeat: [14, 14] })

export const screenTexture = () =>
  make('movie', 512, 288, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#2B4A6F'); g.addColorStop(0.55, '#E3A15A'); g.addColorStop(1, '#3A2A3D')
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(20,20,30,0.55)'
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.3, h * 0.55); ctx.lineTo(w * 0.55, h * 0.75); ctx.lineTo(w * 0.8, h * 0.5); ctx.lineTo(w, h * 0.7); ctx.lineTo(w, h); ctx.fill()
  })

export const barkTexture = () =>
  make('bark', 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#4A3B2C'; ctx.fillRect(0, 0, w, h)
    const r = rng(3)
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = r() > 0.5 ? '#5E4C39' : '#352A1F'
      ctx.fillRect(r() * w, r() * h, 2 + r() * 4, 10 + r() * 40)
    }
  }, { repeat: [2, 3] })

export const popcornStripeTexture = () =>
  make('popcorn', 128, 128, (ctx, w, h) => {
    for (let x = 0; x < w; x += 16) { ctx.fillStyle = (x / 16) % 2 ? '#F4F0E8' : '#C8202E'; ctx.fillRect(x, 0, 16, h) }
  })

export const moneyTexture = () =>
  make('money', 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#9DBF8E'; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#4E6B44'; ctx.lineWidth = 4; ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.fillStyle = '#4E6B44'; ctx.font = 'bold 48px Georgia'; ctx.fillText('100', 20, h - 30)
    ctx.beginPath(); ctx.arc(w * 0.7, h / 2, 30, 0, 7); ctx.stroke()
  })

// A cluster of leaves on transparent, for foliage cards (msasa-like leaflets).
export const leafClusterTexture = () =>
  make('leaf-cluster', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const r = rng(101)
    const cols = ['#4F6E2C', '#62853A', '#7A9C46', '#3E5A24', '#8BAA55']
    for (let i = 0; i < 90; i++) {
      const a = r() * Math.PI * 2
      const d = Math.sqrt(r()) * w * 0.42
      leafShape(ctx, w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 18 + r() * 16, r() * 6.3, cols[Math.floor(r() * cols.length)])
    }
  })
