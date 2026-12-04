// =====================================================================
// COLOURS, PATTERNS AND TEXTILE SLOTS FOR THE 3D BUILDER
//
// `availability`:
//   confirmed: named by the business as an option it offers
//   observed:  visible in Exquisite Camping photos; stock must be confirmed
// =====================================================================

import type { Availability } from './inventory'

export type ColourId =
  | 'green' | 'blue' | 'red' | 'yellow' | 'grey' | 'orange'
  | 'pink' | 'blush' | 'white' | 'black' | 'mustard' | 'navy' | 'teal'

export type Colour = { id: ColourId; name: string; hex: string; availability: Availability }

export const COLOURS: Record<ColourId, Colour> = {
  green: { id: 'green', name: 'Green', hex: '#4E7A3A', availability: 'confirmed' },
  blue: { id: 'blue', name: 'Blue', hex: '#1F7FA8', availability: 'confirmed' },
  red: { id: 'red', name: 'Red', hex: '#B3122A', availability: 'confirmed' },
  yellow: { id: 'yellow', name: 'Yellow', hex: '#E7B416', availability: 'confirmed' },
  grey: { id: 'grey', name: 'Grey', hex: '#9EA1A3', availability: 'confirmed' },
  orange: { id: 'orange', name: 'Orange', hex: '#E8641B', availability: 'confirmed' },
  pink: { id: 'pink', name: 'Pink', hex: '#F25AA7', availability: 'confirmed' },
  blush: { id: 'blush', name: 'Blush', hex: '#F2C9BE', availability: 'confirmed' },
  white: { id: 'white', name: 'White', hex: '#F3F1EC', availability: 'confirmed' },
  black: { id: 'black', name: 'Black', hex: '#24262A', availability: 'confirmed' },
  mustard: { id: 'mustard', name: 'Mustard', hex: '#D9A04A', availability: 'observed' },
  navy: { id: 'navy', name: 'Navy', hex: '#24346B', availability: 'observed' },
  teal: { id: 'teal', name: 'Teal', hex: '#1E9AA8', availability: 'observed' },
}

// Throw and pillow colours confirmed by the business (pink, blush and orange
// confirmed December 2026). Add any unconfirmed colours to TEXTILE_OBSERVED.
export const TEXTILE_CONFIRMED: ColourId[] = ['green', 'blue', 'red', 'yellow', 'pink', 'blush', 'orange']
export const TEXTILE_OBSERVED: ColourId[] = []

// Balloon colours confirmed by the business (pink, white and black confirmed
// December 2026). Add any unconfirmed colours to BALLOON_OBSERVED.
export const BALLOON_CONFIRMED: ColourId[] = ['grey', 'blue', 'yellow', 'red', 'green', 'orange', 'pink', 'white', 'black']
export const BALLOON_OBSERVED: ColourId[] = []

// Base duvet / bed cover. None of these are named by the business yet; each is
// a cover visible in the reference photos.
export type DuvetId = 'blush' | 'white' | 'botanical' | 'sage' | 'charcoal' | 'navy-check'
export const DUVETS: Record<DuvetId, { id: DuvetId; name: string; base: string; pattern?: 'botanical' | 'check'; seenIn: string }> = {
  blush: { id: 'blush', name: 'Blush quilted', base: '#F1CFC4', seenIn: 'ec-spring.jpg' },
  white: { id: 'white', name: 'White', base: '#F4F3F0', seenIn: 'ec-pink.jpg' },
  botanical: { id: 'botanical', name: 'Botanical print', base: '#F3EEE6', pattern: 'botanical', seenIn: 'ec-fall-setup.jpg' },
  sage: { id: 'sage', name: 'Sage green', base: '#7C8B6E', seenIn: 'ec-winter.jpg' },
  charcoal: { id: 'charcoal', name: 'Charcoal quilted', base: '#34363C', seenIn: 'ec-summertime.jpg' },
  'navy-check': { id: 'navy-check', name: 'Tan (blue throw)', base: '#D9A27B', seenIn: 'ec-blue.jpg' },
}

// Decorative cushion prints visible in the photos.
export type PatternId = 'solid' | 'leaf' | 'floral' | 'chain' | 'blue-leaf' | 'sunflower'
export const PATTERNS: Record<PatternId, { id: PatternId; name: string; seenIn: string }> = {
  solid: { id: 'solid', name: 'Solid colour', seenIn: 'all setups' },
  leaf: { id: 'leaf', name: 'Leaf print', seenIn: 'ec-spring.jpg' },
  floral: { id: 'floral', name: 'Floral print', seenIn: 'ec-pink.jpg' },
  chain: { id: 'chain', name: 'Chain print', seenIn: 'ec-fall-setup.jpg' },
  'blue-leaf': { id: 'blue-leaf', name: 'Watercolour leaf', seenIn: 'ec-blue.jpg' },
  sunflower: { id: 'sunflower', name: 'Sunflower print', seenIn: 'ec-winter.jpg' },
}

// Shag rug colours visible in the photos.
export type RugId = 'brown' | 'orange' | 'burgundy' | 'navy' | 'purple'
export const RUGS: Record<RugId, { id: RugId; name: string; hex: string; tip: string; seenIn: string }> = {
  brown: { id: 'brown', name: 'Tan / brown shag', hex: '#8A6A44', tip: '#B89363', seenIn: 'ec-spring.jpg' },
  orange: { id: 'orange', name: 'Orange shag', hex: '#E0661F', tip: '#F59248', seenIn: 'ec-fall-setup.jpg' },
  burgundy: { id: 'burgundy', name: 'Burgundy shag', hex: '#5E0F1F', tip: '#84203A', seenIn: 'ec-pink.jpg' },
  navy: { id: 'navy', name: 'Navy shag', hex: '#1F2B5C', tip: '#3F4F8F', seenIn: 'ec-blue.jpg' },
  purple: { id: 'purple', name: 'Purple shag', hex: '#2E2366', tip: '#4C3D93', seenIn: 'ec-winter.jpg' },
}

export type GarlandId = 'red-rose' | 'orange' | 'yellow' | 'pink'
export const GARLANDS: Record<GarlandId, { id: GarlandId; name: string; flower: string; seenIn: string }> = {
  'red-rose': { id: 'red-rose', name: 'Red rose', flower: '#C2142B', seenIn: 'ec-pink.jpg, ec-proposal.jpg' },
  orange: { id: 'orange', name: 'Orange blossom', flower: '#EE6A1E', seenIn: 'ec-fall-setup.jpg' },
  yellow: { id: 'yellow', name: 'Yellow rose', flower: '#F2C21B', seenIn: 'ec-lakeside.jpg' },
  pink: { id: 'pink', name: 'Pink blossom', flower: '#F06BA8', seenIn: 'not yet photographed' },
}

export const colourHex = (id: string | undefined, fallback = '#cccccc') =>
  (id && (COLOURS as Record<string, Colour>)[id]?.hex) || fallback
