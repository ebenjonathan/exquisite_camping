// Builder configuration: the complete, serialisable description of a setup.
// Everything else (3D layout, summary, WhatsApp message, share link) is derived from it.

import type { ColourId, DuvetId, GarlandId, PatternId, RugId } from '@/data/builder/colours'
import type { TentId } from '@/data/builder/tents'
import { INVENTORY_BY_ID } from '@/data/builder/inventory'

export type BalloonPlacement = 'front-corners' | 'apex' | 'ceiling' | 'floor'

export const BALLOON_PLACEMENTS: { id: BalloonPlacement; name: string; hint: string }[] = [
  { id: 'front-corners', name: 'Front corners', hint: 'Clusters tied inside the front beam' },
  { id: 'apex', name: 'Roof cluster', hint: 'A large cluster on the front roof' },
  { id: 'ceiling', name: 'Hanging inside', hint: 'Clusters hung from the roof beams' },
  { id: 'floor', name: 'Floor scatter', hint: 'Loose balloons in front of the bed' },
]

export type BuilderColours = {
  duvet: DuvetId
  throw: ColourId
  pillows: ColourId
  cushions: ColourId
  cushionPattern: PatternId
  rug: RugId
  balloonA: ColourId
  balloonB: ColourId | null
  garland: GarlandId
  blanket: ColourId
}

export type BuilderConfig = {
  v: 1
  presetId: string | null
  tent: TentId
  qty: Record<string, number>
  colours: BuilderColours
  balloonPlacements: BalloonPlacement[]
  flowerType: 'real' | 'artificial'
  message: string // letter board text
  lightLettersText: string
  heartCushions: boolean
  mirrored: boolean // bed on the left instead of the right (ec-pink.jpg)
}

export const MESSAGE_MAX = 60
export const LIGHT_LETTERS_MAX = 10

export const qtyOf = (c: BuilderConfig, id: string) => c.qty[id] ?? 0
export const has = (c: BuilderConfig, id: string) => qtyOf(c, id) > 0

// A minimal, functional setup: what a basic glamping booking typically includes.
export const BLANK_CONFIG: BuilderConfig = {
  v: 1,
  presetId: null,
  tent: 'standard',
  qty: {
    'double-bed': 1,
    lounger: 1,
    'bedside-table': 1,
    'folding-chair': 2,
    'coffee-table': 1,
    'outdoor-mat': 1,
    lamps: 2,
    'decor-cushions': 2,
  },
  colours: {
    duvet: 'white',
    throw: 'green',
    pillows: 'green',
    cushions: 'green',
    cushionPattern: 'solid',
    rug: 'brown',
    balloonA: 'green',
    balloonB: null,
    garland: 'yellow',
    blanket: 'mustard',
  },
  balloonPlacements: ['front-corners'],
  flowerType: 'artificial',
  message: 'HAPPY BIRTHDAY',
  lightLettersText: 'MARRY ME',
  heartCushions: false,
  mirrored: false,
}

// Drop unknown inventory ids and clamp quantities to inventory limits.
export const sanitiseConfig = (raw: unknown): BuilderConfig | null => {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Partial<BuilderConfig>
  if (r.v !== 1) return null
  const qty: Record<string, number> = {}
  for (const [id, n] of Object.entries(r.qty ?? {})) {
    const item = INVENTORY_BY_ID[id]
    if (!item || typeof n !== 'number' || n <= 0) continue
    qty[id] = Math.min(Math.floor(n), item.maxQty)
  }
  return {
    ...BLANK_CONFIG,
    ...r,
    tent: r.tent === 'large' ? 'large' : 'standard',
    qty,
    colours: { ...BLANK_CONFIG.colours, ...(r.colours ?? {}) },
    balloonPlacements: Array.isArray(r.balloonPlacements)
      ? r.balloonPlacements.filter((p) => BALLOON_PLACEMENTS.some((b) => b.id === p))
      : BLANK_CONFIG.balloonPlacements,
    message: String(r.message ?? '').slice(0, MESSAGE_MAX),
    lightLettersText: String(r.lightLettersText ?? '').slice(0, LIGHT_LETTERS_MAX),
    flowerType: r.flowerType === 'real' ? 'real' : 'artificial',
    heartCushions: Boolean(r.heartCushions),
    mirrored: Boolean(r.mirrored),
  }
}
