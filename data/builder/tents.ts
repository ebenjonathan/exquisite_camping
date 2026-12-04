// =====================================================================
// TENT SPECIFICATIONS
//
// The Exquisite Camping tent is an inflatable air-beam canvas tent: cream
// polycotton canvas over thick inflatable beams, a rectangular floor, near-
// vertical walls, a low pitched ridge roof, a front panel that rolls up to the
// eave, and grid-paned windows with tan strap frames. See ec-fall-setup.jpg
// (beams and windows), ec-details.jpg (roof windows), ec-group.jpg (exterior,
// two sizes) and ec-spring.jpg (front porch overhang and rolled front).
//
// Dimensions confirmed by the business (December 2026). Everything in the
// builder reads from here, so changing a number updates the model and the
// spatial rules together.
// =====================================================================

export type TentId = 'standard' | 'large'

export type TentSpec = {
  id: TentId
  name: string
  summary: string
  width: number // interior, metres (x axis, left to right as seen from the front)
  depth: number // interior, metres (z axis, back to front)
  wallHeight: number // eave height
  ridgeHeight: number
  porch: number // roof overhang beyond the front wall
  beamRadius: number
  bays: number // number of air-beam arches minus one
  sideWindows: number // per side wall
  backWindows: number
  roofWindows: number // clear/mesh panels per roof side (ec-details.jpg)
  sleeps: string
  estimated: boolean
  photoRefs: string[]
}

export const TENTS: Record<TentId, TentSpec> = {
  standard: {
    id: 'standard',
    name: 'Standard tent',
    summary: 'Our signature air tent. Fits a double bed with lounge seating beside it.',
    width: 4.0,
    depth: 3.0,
    wallHeight: 1.8,
    ridgeHeight: 2.7,
    porch: 0.4,
    beamRadius: 0.085,
    bays: 2,
    sideWindows: 1,
    backWindows: 2,
    roofWindows: 1,
    sleeps: '2 guests',
    estimated: false,
    photoRefs: ['ec-spring.jpg', 'ec-pink.jpg', 'ec-fall-setup.jpg', 'ec-details.jpg'],
  },
  large: {
    id: 'large',
    name: 'Large tent',
    summary: 'A wider, deeper air tent with an extra bay. Room for an extra bed and two loungers.',
    width: 5.2,
    depth: 3.8,
    wallHeight: 1.9,
    ridgeHeight: 3.0,
    porch: 0.45,
    beamRadius: 0.095,
    bays: 3,
    sideWindows: 2,
    backWindows: 2,
    roofWindows: 2,
    sleeps: 'Up to 4–5 guests (family setups)',
    estimated: false,
    photoRefs: ['ec-group.jpg (larger tents on the right of the row)'],
  },
}

// Interior clearances used by the spatial rules (metres).
export const CLEARANCE = {
  wall: 0.1, // gap between furniture and canvas walls
  between: 0.05, // gap between neighbouring back-row items
  entrance: 0.6, // walkway kept free inside the front opening
  heaterSafety: 3.0, // minimum distance from a gas cooker or braai to the tent
  heaterToRug: 1.5, // minimum distance from a gas cooker or braai to rugs or seating
}
