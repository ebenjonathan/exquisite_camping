// =====================================================================
// EXQUISITE CAMPING PHOTOGRAPHY
// Supplied business photos (originals in /public, e.g. /public/ec-proposal.jpg).
// Optimised copies live in /public/photos as <name>-800.jpg and <name>-1600.jpg
// (the 1600 copy is capped at the original size). To add a photo: put the
// original in /public, generate both copies, and register it below.
//
// Alt text describes what is visible. It deliberately does not name a venue,
// because the photos' locations have not been confirmed.
// `position` is the CSS object-position that keeps the subject in frame when cropped.
// =====================================================================

export type PhotoKey =
  | 'ec-birthday'
  | 'ec-blue'
  | 'ec-couples'
  | 'ec-couples-camping'
  | 'ec-details'
  | 'ec-fall'
  | 'ec-fall-setup'
  | 'ec-group'
  | 'ec-lakeside'
  | 'ec-night'
  | 'ec-pink'
  | 'ec-proposal'
  | 'ec-romantic-glamping'
  | 'ec-spring'
  | 'ec-summer'
  | 'ec-summertime'
  | 'ec-valentines'
  | 'ec-valentines-details'
  | 'ec-winter'

export type PhotoAsset = {
  width: number // largest served width (the -1600 copy, or -800 if that is the largest)
  height: number
  small: [number, number] // dimensions of the -800 copy
  hasLarge: boolean
  alt: string
  position?: string
}

export const PHOTOS: Record<PhotoKey, PhotoAsset> = {
  'ec-birthday': {
    width: 1066, height: 1600, small: [533, 800], hasLarge: true,
    alt: 'A guest relaxing in a camp chair beside a "Happy Birthday" letter board, flowers and a styled tent',
    position: '50% 40%',
  },
  'ec-blue': {
    width: 720, height: 720, small: [720, 720], hasLarge: false,
    alt: 'Glamping tent under a tree with a made bed, loungers, blue cushions and a rug with a low table',
  },
  'ec-couples': {
    width: 1280, height: 1600, small: [640, 800], hasLarge: true,
    alt: 'A smiling couple relaxing on the bed inside a glamping tent',
    position: '50% 45%',
  },
  'ec-couples-camping': {
    width: 1280, height: 1600, small: [640, 800], hasLarge: true,
    alt: 'A couple sitting together outside a decorated glamping tent with red balloons and roses',
    position: '40% 60%',
  },
  'ec-details': {
    width: 720, height: 960, small: [600, 800], hasLarge: true,
    alt: 'Inside a glamping tent: a made bed with cushions, a lounger, a side table with flowers and a soft rug',
    position: '50% 60%',
  },
  'ec-fall': {
    width: 1200, height: 1600, small: [600, 800], hasLarge: true,
    alt: 'Glamping tent in the bush decorated with orange balloons, with a bed, loungers and an orange rug',
    position: '50% 60%',
  },
  'ec-fall-setup': {
    width: 1200, height: 1600, small: [600, 800], hasLarge: true,
    alt: 'Close view of an orange-themed glamping setup with balloons, a made bed, cushions and a flower basket',
    position: '50% 55%',
  },
  'ec-group': {
    width: 1600, height: 1200, small: [800, 600], hasLarge: true,
    alt: 'A row of Exquisite Camping tents set up in an open field among trees for a group',
    position: '50% 55%',
  },
  'ec-lakeside': {
    width: 1200, height: 1600, small: [600, 800], hasLarge: true,
    alt: 'A glamping tent with chairs and a small table set up beside the water among trees',
    position: '50% 55%',
  },
  'ec-night': {
    width: 810, height: 1080, small: [600, 800], hasLarge: true,
    alt: 'A glamping setup at night, lit by string lights and lanterns, with a bed, loungers and a picnic rug',
    position: '50% 55%',
  },
  'ec-pink': {
    width: 1200, height: 1600, small: [600, 800], hasLarge: true,
    alt: 'Pink-themed birthday glamping setup with balloons, flowers, cushions and a birthday letter board',
    position: '50% 45%',
  },
  'ec-proposal': {
    width: 1600, height: 1066, small: [800, 533], hasLarge: true,
    alt: 'Proposal setup with red and white balloons, a glowing tent and light-up letters spelling "Will you marry me"',
    position: '50% 60%',
  },
  'ec-romantic-glamping': {
    width: 1280, height: 1600, small: [640, 800], hasLarge: true,
    alt: 'A couple sharing a happy moment on the bed inside a glamping tent',
    position: '50% 50%',
  },
  'ec-spring': {
    width: 1080, height: 1080, small: [800, 800], hasLarge: true,
    alt: 'Glamping tent under a large tree with a made bed, a lounger, red accents and a picnic rug set with a tray',
  },
  'ec-summer': {
    width: 720, height: 960, small: [600, 800], hasLarge: true,
    alt: 'Open-sided glamping tent with two beds, camp chairs and a table under a blue sky',
    position: '50% 55%',
  },
  'ec-summertime': {
    width: 720, height: 960, small: [600, 800], hasLarge: true,
    alt: 'Glamping tent in a grassy field with a bed, cushions and a checked picnic blanket in front',
    position: '50% 55%',
  },
  'ec-valentines': {
    width: 1600, height: 1200, small: [800, 600], hasLarge: true,
    alt: 'Romantic glamping setup with red and white balloons, rose petals in a heart on the bed and a red rug',
    position: '50% 55%',
  },
  'ec-valentines-details': {
    width: 1600, height: 1200, small: [800, 600], hasLarge: true,
    alt: 'Close-up of a bed decorated with a heart of rose petals, red throw and heart cushion',
    position: '50% 60%',
  },
  'ec-winter': {
    width: 1600, height: 1200, small: [800, 600], hasLarge: true,
    alt: 'Spacious glamping tent with green and yellow balloons, a made bed, a lounger and a table',
    position: '50% 60%',
  },
}

export const photoSrc = (key: PhotoKey, size: 'small' | 'large' = 'large') => {
  const p = PHOTOS[key]
  return `/photos/${key}-${size === 'large' && p.hasLarge ? 1600 : 800}.jpg`
}

export const photoSrcSet = (key: PhotoKey) => {
  const p = PHOTOS[key]
  return [
    `/photos/${key}-800.jpg ${p.small[0]}w`,
    ...(p.hasLarge && p.width > p.small[0] ? [`/photos/${key}-1600.jpg ${p.width}w`] : []),
  ].join(', ')
}
