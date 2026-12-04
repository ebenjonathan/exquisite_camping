// =====================================================================
// REFERENCE PRESETS
//
// Each preset reproduces a real Exquisite Camping setup from a supplied
// photograph. They are editable starting points, not priced packages.
// =====================================================================

import type { BuilderConfig } from '@/lib/builder/config'
import type { PhotoKey } from '@/lib/photos'

export type Preset = {
  id: string
  name: string
  photo: PhotoKey
  photoFile: string
  description: string
  evening?: boolean
  config: BuilderConfig
}

export const PRESETS: Preset[] = [
  {
    id: 'red-blush-romantic',
    name: 'Red & blush romantic',
    photo: 'ec-spring',
    photoFile: 'ec-spring.jpg',
    description:
      'Blush bedding with a red throw, two loungers, roses on the bedside table, red balloons in the front corners and a tan shag rug with floor pillows outside.',
    config: {
      v: 1,
      presetId: 'red-blush-romantic',
      tent: 'standard',
      qty: {
        'double-bed': 1,
        lounger: 2,
        'bedside-table': 1,
        'x-side-table': 1,
        'foldable-table': 1,
        'coffee-table': 1,
        'folding-chair': 2,
        'outdoor-mat': 1,
        'standard-mat': 1,
        'shag-rug': 1,
        'decor-cushions': 3,
        'floor-pillows': 3,
        'flowers-roses': 1,
        'extra-vases': 2,
        'dried-flowers': 1,
        'letter-board': 1,
        balloons: 1,
        'fairy-lights': 1,
        lamps: 4,
        basket: 1,
        'serving-tray': 1,
        'board-games': 1,
        wine: 1,
        blankets: 1,
      },
      colours: {
        duvet: 'blush',
        throw: 'red',
        pillows: 'blush',
        cushions: 'red',
        cushionPattern: 'leaf',
        rug: 'brown',
        balloonA: 'red',
        balloonB: null,
        garland: 'red-rose',
        blanket: 'mustard',
      },
      balloonPlacements: ['front-corners'],
      flowerType: 'real',
      message: 'HAPPY BIRTHDAY YOU ARE THE BEST',
      lightLettersText: 'MARRY ME',
      heartCushions: false,
      mirrored: false,
    },
  },
  {
    id: 'pink-celebration',
    name: 'Pink celebration',
    photo: 'ec-pink',
    photoFile: 'ec-pink.jpg',
    description:
      'White duvet with pink throws and heart cushions, floral prints on the loungers, a red rose garland, pink balloons hung inside and scattered on the floor, and a burgundy rug with a birthday letter board.',
    config: {
      v: 1,
      presetId: 'pink-celebration',
      tent: 'standard',
      qty: {
        'double-bed': 1,
        lounger: 2,
        'bedside-table': 1,
        'foldable-table': 1,
        'coffee-table': 1,
        'outdoor-mat': 1,
        'shag-rug': 1,
        'decor-cushions': 4,
        'floor-pillows': 1,
        'flowers-garden': 1,
        'extra-vases': 1,
        garland: 1,
        'letter-board': 1,
        balloons: 1,
        lanterns: 1,
        blankets: 1,
      },
      colours: {
        duvet: 'white',
        throw: 'pink',
        pillows: 'white',
        cushions: 'pink',
        cushionPattern: 'floral',
        rug: 'burgundy',
        balloonA: 'pink',
        balloonB: null,
        garland: 'red-rose',
        blanket: 'pink',
      },
      balloonPlacements: ['apex', 'ceiling', 'floor'],
      flowerType: 'artificial',
      message: 'HAPPY BIRTHDAY',
      lightLettersText: 'MARRY ME',
      heartCushions: true,
      mirrored: true,
    },
  },
  {
    id: 'orange-blue-outdoor',
    name: 'Orange & blue outdoor',
    photo: 'ec-fall-setup',
    photoFile: 'ec-fall-setup.jpg',
    description:
      'Botanical duvet with a blue throw and orange cushions, one lounger with orange heart cushions, orange balloons and blossom garlands on the frame, and an orange shag rug inside and out with a woven basket.',
    config: {
      v: 1,
      presetId: 'orange-blue-outdoor',
      tent: 'standard',
      qty: {
        'double-bed': 1,
        lounger: 1,
        'bedside-table': 1,
        'x-side-table': 1,
        'coffee-table': 1,
        'folding-chair': 1,
        'outdoor-mat': 1,
        'shag-rug': 1,
        'inside-rug': 1,
        'decor-cushions': 4,
        'floor-pillows': 3,
        'flowers-garden': 1,
        'extra-vases': 1,
        garland: 1,
        balloons: 1,
        lanterns: 2,
        basket: 1,
      },
      colours: {
        duvet: 'botanical',
        throw: 'blue',
        pillows: 'white',
        cushions: 'orange',
        cushionPattern: 'chain',
        rug: 'orange',
        balloonA: 'orange',
        balloonB: null,
        garland: 'orange',
        blanket: 'orange',
      },
      balloonPlacements: ['apex', 'ceiling'],
      flowerType: 'artificial',
      message: 'HAPPY BIRTHDAY',
      lightLettersText: 'MARRY ME',
      heartCushions: false,
      mirrored: false,
    },
  },
]

export const PRESETS_BY_ID: Record<string, Preset> = Object.fromEntries(PRESETS.map((p) => [p.id, p]))
