// =====================================================================
// SPATIAL LAYOUT ENGINE
//
// Turns a BuilderConfig into concrete positions for every 3D object and
// reports anything that cannot be placed. Pure and deterministic, so it is
// unit-tested (tests/layout.test.ts) and shared by the scene, the rules and
// the summary.
//
// Coordinates (metres): origin at the centre of the tent floor.
//   x: left (-) to right (+), as seen from the front
//   y: up
//   z: back (-) to front (+). The entrance faces +z.
//
// The arrangement follows the reference photos: loungers on the left, a
// bedside table between, the double bed against the back-right wall, and an
// outdoor "living room" (mat, rug, coffee table, floor pillows, chairs) in
// front of the open entrance.
// =====================================================================

import { CLEARANCE, TENTS, TentSpec } from '@/data/builder/tents'
import { INVENTORY_BY_ID, ModelRef } from '@/data/builder/inventory'
import type { BuilderConfig } from './config'
import { has, qtyOf } from './config'

export type Vec3 = [number, number, number]

export type Zone = 'interior' | 'outdoor' | 'surface' | 'structure' | 'safety'

export type Placed = {
  key: string
  itemId: string
  model: ModelRef
  pos: Vec3
  rotY: number
  zone: Zone
  // Floor footprint [width x, depth z] before rotation. Present on floor
  // furniture, which is collision-checked.
  footprint?: [number, number]
  // Flat items (rugs, mats) may sit under furniture.
  flat?: boolean
  props?: Record<string, unknown>
}

export type Issue = { itemId: string; level: 'error' | 'warning'; message: string }

export type Rect = { x: number; z: number; w: number; d: number }

export type Layout = {
  tent: TentSpec
  placed: Placed[]
  issues: Issue[]
  rug: Rect // the outdoor living area (drawn or virtual)
  safetyZone: { x: number; z: number; r: number } | null
  backRow: { required: number; available: number }
}

const FOOT = (id: string): [number, number] => INVENTORY_BY_ID[id]?.footprint ?? [0.4, 0.4]

// --------------------------------------------------------------------
// Capacity: the beds, loungers and bedside table share the back row.
// --------------------------------------------------------------------
export const backRowRequirement = (c: BuilderConfig) => {
  const widths: number[] = []
  if (has(c, 'double-bed')) widths.push(FOOT('double-bed')[0])
  if (has(c, 'single-bed')) widths.push(FOOT('single-bed')[0])
  for (let i = 0; i < qtyOf(c, 'lounger'); i++) widths.push(FOOT('lounger')[0])
  if (has(c, 'bedside-table')) widths.push(FOOT('bedside-table')[0])
  const sum = widths.reduce((a, b) => a + b, 0)
  const gaps = Math.max(0, widths.length - 1) * CLEARANCE.between
  return sum + gaps + 2 * CLEARANCE.wall
}

// Table tops: height and slot offsets (local x, z) for small objects.
const SURFACE_SPEC: Record<'xTable' | 'slatTable' | 'trayTable', { h: number; slots: [number, number][] }> = {
  xTable: { h: 0.62, slots: [[-0.11, -0.06], [0.12, -0.05], [0, 0.09]] },
  slatTable: { h: 0.56, slots: [[-0.2, -0.06], [0.02, 0.07], [0.22, -0.05]] },
  trayTable: { h: 0.3, slots: [[0, 0], [-0.2, 0.04], [0.2, -0.04]] },
}

type Surface = { key: string; model: keyof typeof SURFACE_SPEC; pos: Vec3; rotY: number; used: boolean[] }

// Items that sit on tables, in the order they claim a slot, with the
// surfaces they prefer and whether they can go on the floor instead.
const SURFACE_DEMAND: { id: string; prefer: string[]; floorOk: boolean; slot?: number }[] = [
  { id: 'serving-tray', prefer: ['coffee'], floorOk: true, slot: 0 },
  { id: 'bouquet', prefer: ['bedside', 'side-right', 'foldable', 'coffee', 'side-left'], floorOk: true },
  { id: 'letter-board', prefer: ['side-right', 'coffee', 'foldable', 'side-left'], floorOk: true },
  { id: 'dried-flowers', prefer: ['side-right', 'side-left', 'foldable', 'bedside'], floorOk: true },
  { id: 'lamps', prefer: ['bedside', 'bedside', 'foldable', 'side-right', 'coffee', 'side-left'], floorOk: false },
  { id: 'lanterns', prefer: ['bedside', 'side-left', 'side-right', 'coffee'], floorOk: true },
  { id: 'popcorn', prefer: ['coffee', 'foldable'], floorOk: true },
  { id: 'cupcakes', prefer: ['coffee', 'foldable'], floorOk: true },
  { id: 'snacks', prefer: ['foldable', 'coffee'], floorOk: true },
  { id: 'marshmallows', prefer: ['coffee', 'foldable'], floorOk: true },
  { id: 'board-games', prefer: ['foldable', 'coffee'], floorOk: true },
  { id: 'speaker', prefer: ['foldable', 'side-left', 'bedside'], floorOk: false },
  { id: 'extra-vases', prefer: ['foldable', 'coffee', 'side-left', 'side-right', 'bedside'], floorOk: false },
]

const BOUQUET_IDS = ['flowers-roses', 'flowers-money', 'flowers-garden', 'flowers-mix']

export const rotatePoint = (x: number, z: number, rot: number): [number, number] => [
  x * Math.cos(rot) + z * Math.sin(rot),
  -x * Math.sin(rot) + z * Math.cos(rot),
]

export function computeLayout(c: BuilderConfig): Layout {
  const tent = TENTS[c.tent]
  const W = tent.width
  const D = tent.depth
  const halfW = W / 2
  const halfD = D / 2
  const floorY = 0.06
  const placed: Placed[] = []
  const issues: Issue[] = []
  const surfaces: Surface[] = []

  const addSurface = (key: string, model: Surface['model'], pos: Vec3, rotY = 0) =>
    surfaces.push({ key, model, pos, rotY, used: SURFACE_SPEC[model].slots.map(() => false) })

  // ---------------- Interior back row ----------------
  const required = backRowRequirement(c)
  const backRowFits = required <= W + 1e-6
  if (!backRowFits) {
    issues.push({
      itemId: 'tent',
      level: 'error',
      message: `The beds, loungers and bedside table need ${required.toFixed(2)} m of wall but the ${tent.name.toLowerCase()} has ${W.toFixed(2)} m. Remove an item or choose the large tent.`,
    })
  }

  const loungers = qtyOf(c, 'lounger')
  const backZ = -halfD + CLEARANCE.wall
  let rightCursor = halfW - CLEARANCE.wall
  let bedLeftEdge = rightCursor

  const cushionsTotal = qtyOf(c, 'decor-cushions')
  const loungerCushions = Math.min(loungers, cushionsTotal)
  const bedCushions = cushionsTotal - loungerCushions
  const blankets = qtyOf(c, 'blankets')
  const petals = has(c, 'petals')

  if (has(c, 'double-bed')) {
    const [w, d] = FOOT('double-bed')
    const x = rightCursor - w / 2
    placed.push({
      key: 'double-bed', itemId: 'double-bed', model: 'airBed', zone: 'interior',
      pos: [x, floorY, backZ + d / 2], rotY: 0, footprint: [w, d],
      props: { width: w, length: d, cushions: has(c, 'single-bed') ? Math.min(bedCushions, 3) : bedCushions, petals, blanket: blankets > (loungers > 0 ? 1 : 0) },
    })
    rightCursor -= w + CLEARANCE.between
    bedLeftEdge = x - w / 2
  }
  if (has(c, 'single-bed')) {
    const [w, d] = FOOT('single-bed')
    const x = rightCursor - w / 2
    placed.push({
      key: 'single-bed', itemId: 'single-bed', model: 'singleBed', zone: 'interior',
      pos: [x, floorY, backZ + d / 2], rotY: 0, footprint: [w, d],
      props: { width: w, length: d, cushions: Math.max(0, bedCushions - 3), petals: false, blanket: blankets > (loungers > 0 ? 2 : 1) },
    })
    rightCursor -= w + CLEARANCE.between
    bedLeftEdge = x - w / 2
  }

  // Loungers pack from the left wall.
  let leftCursor = -halfW + CLEARANCE.wall
  const [lw, ld] = FOOT('lounger')
  for (let i = 0; i < loungers; i++) {
    const x = leftCursor + lw / 2
    // The front lounger sits slightly forward and angled, as in ec-spring.jpg.
    const stagger = loungers === 2 && i === 0 ? 0.12 : 0
    placed.push({
      key: `lounger-${i}`, itemId: 'lounger', model: 'lounger', zone: 'interior',
      pos: [x, floorY, backZ + ld / 2 + stagger], rotY: loungers === 2 ? (i === 0 ? 0.05 : 0) : 0.04,
      footprint: [lw, ld],
      props: {
        cushion: i < loungerCushions,
        throw: i === 0 && blankets > 0,
      },
    })
    leftCursor += lw + CLEARANCE.between
  }

  if (has(c, 'bedside-table')) {
    const [w, d] = FOOT('bedside-table')
    // Centred in the gap between the loungers and the beds, or beside the bed.
    const gapLeft = loungers > 0 ? leftCursor - CLEARANCE.between : -halfW + CLEARANCE.wall
    const gapRight = has(c, 'double-bed') || has(c, 'single-bed') ? bedLeftEdge : halfW - CLEARANCE.wall
    let x = (gapLeft + gapRight) / 2
    if (loungers === 0) x = gapRight - CLEARANCE.between - w / 2
    const pos: Vec3 = [x, floorY, backZ + d / 2 + 0.04]
    placed.push({ key: 'bedside-table', itemId: 'bedside-table', model: 'xTable', zone: 'interior', pos, rotY: 0, footprint: [w, d] })
    addSurface('bedside', 'xTable', pos)
  }

  if (has(c, 'inside-rug')) {
    const depth = Math.min(1.0, D * 0.32)
    placed.push({
      key: 'inside-rug', itemId: 'inside-rug', model: 'insideRug', zone: 'interior', flat: true,
      pos: [0, floorY + 0.005, halfD - depth / 2 - 0.08], rotY: 0, footprint: [W - 0.5, depth],
    })
  }

  // Mirror the interior when the bed goes on the left (ec-pink.jpg).
  if (c.mirrored) {
    for (const p of placed) {
      p.pos = [-p.pos[0], p.pos[1], p.pos[2]]
      p.rotY = -p.rotY
    }
    for (const s of surfaces) s.pos = [-s.pos[0], s.pos[1], s.pos[2]]
  }

  // ---------------- Outdoor living area ----------------
  const rugW = c.tent === 'large' ? 3.0 : 2.4
  const rugD = c.tent === 'large' ? 2.1 : 1.8
  const R = { x: 0, z: halfD + 0.35 + rugD / 2 }
  const rw = rugW / 2
  const rd = rugD / 2
  const rug: Rect = { x: R.x, z: R.z, w: rugW, d: rugD }

  if (has(c, 'outdoor-mat')) {
    const depth = rugD + 1.9
    placed.push({
      key: 'outdoor-mat', itemId: 'outdoor-mat', model: 'groundsheet', zone: 'outdoor', flat: true,
      pos: [0, 0.004, halfD + depth / 2 + 0.02], rotY: 0, footprint: [W + 1.4, depth],
    })
  }
  if (has(c, 'standard-mat')) {
    const under = has(c, 'shag-rug')
    placed.push({
      key: 'standard-mat', itemId: 'standard-mat', model: 'picnicMat', zone: 'outdoor', flat: true,
      pos: [0, 0.012, under ? R.z - 0.14 : R.z], rotY: 0,
      footprint: under ? [rugW + 0.1, rugD + 0.1] : [rugW - 0.3, rugD - 0.3],
    })
  }
  if (has(c, 'shag-rug')) {
    placed.push({
      key: 'shag-rug', itemId: 'shag-rug', model: 'shagRug', zone: 'outdoor', flat: true,
      pos: [R.x, 0.02, R.z], rotY: 0, footprint: [rugW, rugD],
    })
  }

  if (has(c, 'coffee-table')) {
    const pos: Vec3 = [R.x, 0.03, R.z + 0.05]
    placed.push({ key: 'coffee-table', itemId: 'coffee-table', model: 'trayTable', zone: 'outdoor', pos, rotY: 0, footprint: FOOT('coffee-table') })
    addSurface('coffee', 'trayTable', pos)
  }

  // Floor pillows around the back and side of the rug.
  const pillowSpots: [number, number, number][] = [
    [-0.78, -0.5, 0.25], [0, -0.62, 0], [0.78, -0.5, -0.25], [-0.9, 0.32, 0.3],
  ]
  for (let i = 0; i < qtyOf(c, 'floor-pillows'); i++) {
    const [dx, dz, rot] = pillowSpots[i]
    placed.push({
      key: `floor-pillow-${i}`, itemId: 'floor-pillows', model: 'floorPillow', zone: 'outdoor',
      pos: [R.x + dx * (rugW / 2.4), 0.03, R.z + dz], rotY: rot, footprint: [0.5, 0.5],
      props: { patterned: i !== 1 },
    })
  }

  // Folding chairs: two flank the rug (ec-spring.jpg), two face the tent.
  const chairSpots: [number, number, number][] = [
    [-(rw + 0.5), 0.1, 0.95], [rw + 0.5, 0.1, -0.95],
    [-0.62, rd + 0.52, Math.PI - 0.15], [0.62, rd + 0.52, Math.PI + 0.15],
  ]
  const outdoorCushions = has(c, 'outdoor-cushions')
  for (let i = 0; i < qtyOf(c, 'folding-chair'); i++) {
    const [dx, dz, rot] = chairSpots[i]
    placed.push({
      key: `folding-chair-${i}`, itemId: 'folding-chair', model: 'butterflyChair', zone: 'outdoor',
      pos: [R.x + dx, 0, R.z + dz], rotY: rot, footprint: FOOT('folding-chair'),
      props: { cushion: outdoorCushions },
    })
  }

  if (has(c, 'foldable-table')) {
    const [w, d] = FOOT('foldable-table')
    const pos: Vec3 = [-halfW + w / 2 - 0.05, 0, halfD + 0.12 + d / 2]
    placed.push({ key: 'foldable-table', itemId: 'foldable-table', model: 'slatTable', zone: 'outdoor', pos, rotY: 0, footprint: [w, d] })
    addSurface('foldable', 'slatTable', pos)
  }

  // Outdoor X-frame side tables stand at the front corners: the first on the
  // side without the slat table (right in ec-spring.jpg, left in ec-fall-setup.jpg).
  const sides = qtyOf(c, 'x-side-table')
  const [sw, sd] = FOOT('x-side-table')
  const rightSpot = { key: 'side-right', pos: [halfW - sw / 2 + 0.02, 0, halfD + 0.15 + sd / 2] as Vec3, rot: -0.08 }
  const leftSpot = has(c, 'foldable-table')
    ? { key: 'side-left', pos: [-halfW - FOOT('foldable-table')[0] / 2 - 0.08 - sw / 2 - 0.15, 0, halfD + 0.9 + sd / 2] as Vec3, rot: 0.08 }
    : { key: 'side-left', pos: [-halfW + sw / 2 - 0.02, 0, halfD + 0.15 + sd / 2] as Vec3, rot: 0.08 }
  const sideSpots = has(c, 'foldable-table') ? [rightSpot, leftSpot] : [leftSpot, rightSpot]
  for (let i = 0; i < sides; i++) {
    const spot = sideSpots[i]
    placed.push({ key: spot.key, itemId: 'x-side-table', model: 'xTable', zone: 'outdoor', pos: spot.pos, rotY: spot.rot, footprint: [sw, sd] })
    addSurface(spot.key, 'xTable', spot.pos, spot.rot)
  }

  if (has(c, 'basket') || has(c, 'wine')) {
    placed.push({
      key: 'basket', itemId: has(c, 'basket') ? 'basket' : 'wine', model: 'basket', zone: 'outdoor',
      pos: [R.x + 0.78 * (rugW / 2.4), 0.03, R.z + 0.45], rotY: -0.1, footprint: [0.45, 0.32],
      props: { wine: has(c, 'wine'), flowers: has(c, 'basket') && has(c, 'garland') },
    })
  }

  // ---------------- Surface items ----------------
  const floorSpots: [number, number][] = [
    [-0.45, 0.62], [0.22, 0.66], [-0.2, -0.25], [0.42, -0.2], [-0.62, 0.05], [0.6, 0.1],
  ]
  let floorSpotIdx = 0
  const surfaceByKey = Object.fromEntries(surfaces.map((s) => [s.key, s]))

  const placeOnSurface = (id: string, model: ModelRef, key: string, prefer: string[], floorOk: boolean, fixedSlot?: number, props?: Record<string, unknown>) => {
    for (const sk of prefer) {
      const s = surfaceByKey[sk]
      if (!s) continue
      const spec = SURFACE_SPEC[s.model]
      const slotIdx = fixedSlot !== undefined ? (s.used[fixedSlot] ? -1 : fixedSlot) : s.used.findIndex((u) => !u)
      if (slotIdx < 0) continue
      s.used[slotIdx] = true
      const [lx, lz] = spec.slots[slotIdx]
      const [ox, oz] = rotatePoint(lx, lz, s.rotY)
      placed.push({
        key, itemId: id, model, zone: 'surface', rotY: s.rotY,
        pos: [s.pos[0] + ox, s.pos[1] + spec.h, s.pos[2] + oz],
        props: { ...props, surface: sk },
      })
      return true
    }
    if (floorOk && floorSpotIdx < floorSpots.length) {
      const [dx, dz] = floorSpots[floorSpotIdx++]
      placed.push({
        key, itemId: id, model, zone: 'surface', rotY: 0,
        pos: [R.x + dx, 0.03, R.z + dz], props: { ...props, surface: 'floor' },
      })
      return true
    }
    return false
  }

  for (const demand of SURFACE_DEMAND) {
    if (demand.id === 'bouquet') {
      const bouquetId = BOUQUET_IDS.find((b) => has(c, b))
      if (bouquetId) {
        placeOnSurface(bouquetId, 'bouquet', 'bouquet', demand.prefer, true, undefined, {
          kind: bouquetId.replace('flowers-', ''), real: c.flowerType === 'real',
        })
      }
      continue
    }
    const item = INVENTORY_BY_ID[demand.id]
    const n = qtyOf(c, demand.id)
    let unplaced = 0
    for (let i = 0; i < n; i++) {
      const ok = placeOnSurface(demand.id, item.model!, `${demand.id}-${i}`, demand.prefer, demand.floorOk, demand.slot, { index: i })
      if (!ok) unplaced++
    }
    if (unplaced > 0) {
      issues.push({
        itemId: demand.id,
        level: 'error',
        message: `${unplaced} × ${item.name.toLowerCase()} need${unplaced === 1 ? 's' : ''} a table. Add a side table or foldable table, or remove ${unplaced === 1 ? 'it' : 'them'}.`,
      })
    }
  }

  // ---------------- Structure (attached to the frame) ----------------
  if (has(c, 'balloons') && c.balloonPlacements.length > 0) {
    placed.push({
      key: 'balloons', itemId: 'balloons', model: 'balloons', zone: 'structure', pos: [0, 0, 0], rotY: 0,
      props: { placements: c.balloonPlacements, mirrored: c.mirrored },
    })
  } else if (has(c, 'balloons')) {
    issues.push({ itemId: 'balloons', level: 'warning', message: 'Choose at least one balloon placement.' })
  }
  if (has(c, 'fairy-lights')) {
    placed.push({ key: 'fairy-lights', itemId: 'fairy-lights', model: 'fairyLights', zone: 'structure', pos: [0, 0, 0], rotY: 0 })
  }
  if (has(c, 'garland')) {
    placed.push({ key: 'garland', itemId: 'garland', model: 'garland', zone: 'structure', pos: [0, 0, 0], rotY: 0 })
  }
  if (petals) {
    placed.push({ key: 'petals', itemId: 'petals', model: 'petals', zone: 'interior', flat: true, pos: [R.x, 0.04, R.z], rotY: 0 })
  }

  // ---------------- Light letters, projector ----------------
  if (has(c, 'light-letters')) {
    const text = (c.lightLettersText || 'MARRY ME').toUpperCase()
    const width = text.length * 0.34
    placed.push({
      key: 'light-letters', itemId: 'light-letters', model: 'lightLetters', zone: 'outdoor',
      pos: [R.x, 0, R.z + rd + 1.35], rotY: Math.PI, footprint: [width, 0.14], props: { text },
    })
  }

  if (has(c, 'projector')) {
    const screen: Vec3 = [halfW + 1.9, 0, R.z + 0.35]
    const target = { x: R.x, z: R.z }
    const rot = Math.atan2(target.x - screen[0], target.z - screen[2])
    placed.push({
      key: 'projector', itemId: 'projector', model: 'projector', zone: 'outdoor',
      pos: [R.x - 1.3, 0, R.z + rd + 0.2], rotY: 0, footprint: [0.32, 0.32],
      props: { screen, screenRot: rot },
    })
  }

  // ---------------- Safety zone (gas cooker, braai) ----------------
  let safetyZone: Layout['safetyZone'] = null
  const cooker = has(c, 'gas-cooker')
  const braai = has(c, 'braai')
  if (cooker || braai) {
    const sx = -halfW - CLEARANCE.heaterSafety - 0.35
    const sz = halfD + 1.0
    safetyZone = { x: sx, z: sz, r: 1.2 }
    if (cooker) {
      placed.push({ key: 'gas-cooker', itemId: 'gas-cooker', model: 'gasCooker', zone: 'safety', pos: [sx, 0, sz - (braai ? 0.55 : 0)], rotY: Math.PI / 2, footprint: [0.5, 0.4] })
    }
    if (braai) {
      placed.push({ key: 'braai', itemId: 'braai', model: 'braai', zone: 'safety', pos: [sx, 0, sz + (cooker ? 0.55 : 0)], rotY: Math.PI / 2, footprint: [0.5, 0.5] })
    }
  }

  return { tent, placed, issues, rug, safetyZone, backRow: { required, available: W } }
}

// --------------------------------------------------------------------
// Geometry helpers (used by tests and the scene)
// --------------------------------------------------------------------

// Axis-aligned bounds of a placed footprint, accounting for rotation.
export const boundsOf = (p: Placed): Rect | null => {
  if (!p.footprint) return null
  const [w, d] = p.footprint
  const cos = Math.abs(Math.cos(p.rotY))
  const sin = Math.abs(Math.sin(p.rotY))
  return { x: p.pos[0], z: p.pos[2], w: w * cos + d * sin, d: w * sin + d * cos }
}

export const rectsOverlap = (a: Rect, b: Rect, margin = 0) =>
  Math.abs(a.x - b.x) * 2 < a.w + b.w - margin * 2 && Math.abs(a.z - b.z) * 2 < a.d + b.d - margin * 2

export const distanceToRect = (px: number, pz: number, r: Rect) => {
  const dx = Math.max(Math.abs(px - r.x) - r.w / 2, 0)
  const dz = Math.max(Math.abs(pz - r.z) - r.d / 2, 0)
  return Math.hypot(dx, dz)
}

export const tentRect = (tent: TentSpec): Rect => ({
  x: 0, z: tent.porch / 2, w: tent.width + 0.2, d: tent.depth + tent.porch,
})
