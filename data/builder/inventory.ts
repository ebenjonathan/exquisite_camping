// =====================================================================
// EXQUISITE CAMPING INVENTORY
//
// The single list of everything a customer can choose in the builder.
// The UI, the 3D scene, the spatial rules, the summary and the WhatsApp
// message all read from here, so the business can change stock, prices and
// availability without touching the 3D engine.
//
// availability
//   confirmed  Named by the business as something it provides.
//   observed   Visible in Exquisite Camping photographs. Shown as
//              "Stock to confirm" until the business confirms it.
//   request    Suggested or "subject to stock". Added to the enquiry as a
//              request only. Never presented as a confirmed product.
//
// price: only set where the business has published a price. Everything
// else is "Custom quotation required".
//
// model: which 3D component renders it (see components/builder/scene).
//   Items without a model are request-only and appear in the summary.
//
// placement: which zone the spatial engine (lib/builder/layout.ts) puts it in.
// =====================================================================

export type Availability = 'confirmed' | 'observed' | 'request'

export type StepId =
  | 'tent' | 'sleeping' | 'bedding' | 'seating' | 'floor' | 'flowers'
  | 'balloons' | 'comfort' | 'entertainment' | 'food' | 'extras' | 'details'

export type ModelRef =
  | 'airBed' | 'singleBed' | 'lounger' | 'butterflyChair' | 'slatTable'
  | 'trayTable' | 'xTable' | 'groundsheet' | 'picnicMat' | 'shagRug' | 'insideRug'
  | 'floorPillow' | 'cushion' | 'bouquet' | 'petals' | 'vase' | 'garland'
  | 'driedFlowers' | 'letterBoard' | 'balloons' | 'fairyLights' | 'lightLetters'
  | 'lamp' | 'blanket' | 'lantern' | 'basket' | 'roundTray' | 'projector'
  | 'speaker' | 'boardGame' | 'popcorn' | 'cupcakes' | 'snacks' | 'marshmallows'
  | 'wine' | 'gasCooker' | 'braai'

export type Placement =
  | 'interior' // inside the tent, on the floor
  | 'outdoor' // on or around the outdoor rug in front of the tent
  | 'surface' // on a table (needs a surface)
  | 'structure' // attached to the tent frame
  | 'safety' // separate outdoor zone with fire-safety clearance
  | 'none' // request only, not drawn

export type ColourSlot =
  | 'duvet' | 'throw' | 'pillows' | 'cushions' | 'rug' | 'balloonA' | 'balloonB' | 'garland'

export type InventoryItem = {
  id: string
  name: string
  step: StepId
  description: string
  model?: ModelRef
  placement: Placement
  maxQty: number
  colourSlots?: ColourSlot[]
  availability: Availability
  price?: { amount: number; unit: string; note?: string }
  premium?: boolean
  group?: string // only one item per group can be selected
  requires?: string[] // at least one of these must be selected
  excludes?: string[]
  footprint?: [number, number] // width (x) and depth (z), metres, for floor items
  seenIn?: string[] // reference photos
  notes?: string
}

const item = (i: InventoryItem) => i

export const INVENTORY: InventoryItem[] = [
  // ---------------- Sleeping ----------------
  item({
    id: 'double-bed', name: 'Double bed', step: 'sleeping', model: 'airBed', placement: 'interior',
    description: 'Raised double air bed with mattress cover, duvet, sleeping pillows and a throw.',
    maxQty: 1, availability: 'confirmed', footprint: [1.52, 2.03],
    colourSlots: ['duvet', 'throw', 'pillows'],
    seenIn: ['ec-spring.jpg', 'ec-pink.jpg', 'ec-fall-setup.jpg'],
  }),
  item({
    id: 'single-bed', name: 'Extra single bed', step: 'sleeping', model: 'singleBed', placement: 'interior',
    description: 'A raised single air bed with matching bedding, for a third guest or a child.',
    maxQty: 1, availability: 'confirmed', footprint: [0.99, 1.91],
    colourSlots: ['duvet', 'throw', 'pillows'],
  }),

  // ---------------- Seating & furniture ----------------
  item({
    id: 'lounger', name: 'Reclining lounge chair', step: 'seating', model: 'lounger', placement: 'interior',
    description: 'The upholstered, flocked reclining lounger with a black base and padded armrests seen inside our tents.',
    maxQty: 2, availability: 'confirmed', footprint: [0.8, 1.6],
    seenIn: ['ec-spring.jpg', 'ec-pink.jpg', 'ec-fall-setup.jpg', 'ec-details.jpg'],
    notes: 'Distinct from the folding outdoor chairs.',
  }),
  item({
    id: 'folding-chair', name: 'Folding outdoor chair', step: 'seating', model: 'butterflyChair', placement: 'outdoor',
    description: 'Khaki canvas folding camp chair with a black frame. Up to four.',
    maxQty: 4, availability: 'confirmed', footprint: [0.62, 0.62],
    seenIn: ['ec-spring.jpg', 'ec-lakeside.jpg', 'ec-birthday.jpg'],
  }),
  item({
    id: 'foldable-table', name: 'Foldable table', step: 'seating', model: 'slatTable', placement: 'outdoor',
    description: 'Roll-top slatted camping table on a folding frame.',
    maxQty: 1, availability: 'confirmed', footprint: [0.7, 0.5],
    seenIn: ['ec-spring.jpg', 'ec-lakeside.jpg', 'ec-winter.jpg'],
  }),
  item({
    id: 'coffee-table', name: 'Low coffee table', step: 'seating', model: 'trayTable', placement: 'outdoor',
    description: 'Low black tray table with folding legs, set on the rug.',
    maxQty: 1, availability: 'confirmed', footprint: [0.62, 0.42],
    seenIn: ['ec-spring.jpg', 'ec-fall-setup.jpg', 'ec-blue.jpg'],
  }),
  item({
    id: 'bedside-table', name: 'Side table (bedside)', step: 'seating', model: 'xTable', placement: 'interior',
    description: 'Black X-frame folding side table beside the bed, for lamps and flowers.',
    maxQty: 1, availability: 'confirmed', footprint: [0.46, 0.36],
    seenIn: ['ec-spring.jpg', 'ec-pink.jpg', 'ec-fall-setup.jpg', 'ec-details.jpg'],
    notes: 'The business lists a "side table". The X-frame style is the one in the photos.',
  }),
  item({
    id: 'x-side-table', name: 'Black X-frame side table (outdoor)', step: 'seating', model: 'xTable', placement: 'outdoor',
    description: 'Additional X-frame side tables at the tent corners, for a letter board, lamp or flowers.',
    maxQty: 2, availability: 'confirmed', footprint: [0.46, 0.36],
    seenIn: ['ec-spring.jpg', 'ec-blue.jpg', 'ec-summertime.jpg'],
  }),

  // ---------------- Mats & floor ----------------
  item({
    id: 'outdoor-mat', name: 'Large outdoor mat', step: 'floor', model: 'groundsheet', placement: 'outdoor',
    description: 'Heavy dark green groundsheet that extends the floor in front of the tent.',
    maxQty: 1, availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-fall-setup.jpg'],
  }),
  item({
    id: 'standard-mat', name: 'Standard mat', step: 'floor', model: 'picnicMat', placement: 'outdoor',
    description: 'Checked picnic mat laid at the front of the rug.',
    maxQty: 1, availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-summertime.jpg'],
  }),
  item({
    id: 'shag-rug', name: 'Textured shag rug (outdoor)', step: 'floor', model: 'shagRug', placement: 'outdoor',
    description: 'Large deep-pile rug in front of the tent.',
    maxQty: 1, availability: 'confirmed', colourSlots: ['rug'],
    seenIn: ['ec-spring.jpg', 'ec-fall-setup.jpg', 'ec-blue.jpg', 'ec-pink.jpg'],
  }),
  item({
    id: 'inside-rug', name: 'Textured rug (inside)', step: 'floor', model: 'insideRug', placement: 'interior',
    description: 'A runner of the same shag rug between the bed and the loungers.',
    maxQty: 1, availability: 'confirmed', colourSlots: ['rug'],
    seenIn: ['ec-fall-setup.jpg', 'ec-details.jpg'],
  }),
  item({
    id: 'decor-cushions', name: 'Decorative cushions', step: 'floor', model: 'cushion', placement: 'interior',
    description: 'Coloured and printed cushions on the bed and loungers.',
    maxQty: 4, availability: 'confirmed', colourSlots: ['cushions'],
    notes: 'The business lists coloured pillows. Prints are as seen in photos.',
  }),
  item({
    id: 'floor-pillows', name: 'Floor pillows', step: 'floor', model: 'floorPillow', placement: 'outdoor',
    description: 'Large square floor pillows around the rug.',
    maxQty: 4, availability: 'confirmed', colourSlots: ['cushions'], requires: ['shag-rug', 'standard-mat', 'outdoor-mat'],
    seenIn: ['ec-spring.jpg', 'ec-fall-setup.jpg', 'ec-blue.jpg'],
  }),

  // ---------------- Flowers & decorations ----------------
  item({
    id: 'flowers-roses', name: 'Roses', step: 'flowers', model: 'bouquet', placement: 'surface', group: 'bouquet',
    description: 'A dome of roses in a glass vase.', maxQty: 1, availability: 'confirmed', seenIn: ['ec-spring.jpg'],
  }),
  item({
    id: 'flowers-money', name: 'Money bouquet', step: 'flowers', model: 'bouquet', placement: 'surface', group: 'bouquet',
    description: 'A fanned bouquet made with notes. Value and design are agreed with you.',
    maxQty: 1, availability: 'confirmed',
  }),
  item({
    id: 'flowers-garden', name: 'Garden bouquet', step: 'flowers', model: 'bouquet', placement: 'surface', group: 'bouquet',
    description: 'Mixed garden flowers in a ceramic vase.', maxQty: 1, availability: 'confirmed',
    seenIn: ['ec-fall-setup.jpg', 'ec-birthday.jpg'],
  }),
  item({
    id: 'flowers-mix', name: 'Roses and garden flower mix', step: 'flowers', model: 'bouquet', placement: 'surface', group: 'bouquet',
    description: 'Roses mixed with seasonal garden flowers.', maxQty: 1, availability: 'confirmed',
  }),
  item({
    id: 'extra-vases', name: 'Extra vase arrangements', step: 'flowers', model: 'vase', placement: 'surface',
    description: 'Small potted or vase arrangements for tables.', maxQty: 2, availability: 'confirmed',
    seenIn: ['ec-spring.jpg', 'ec-fall-setup.jpg'],
  }),
  item({
    id: 'petals', name: 'Flower petals', step: 'flowers', model: 'petals', placement: 'interior',
    description: 'Rose petals scattered on the bed and rug.', maxQty: 1, availability: 'confirmed',
    seenIn: ['ec-proposal.jpg'],
  }),
  item({
    id: 'garland', name: 'Floral garland', step: 'flowers', model: 'garland', placement: 'structure',
    description: 'Artificial flower garland along the front beam of the tent.', maxQty: 1,
    availability: 'confirmed', colourSlots: ['garland'],
    seenIn: ['ec-pink.jpg', 'ec-fall-setup.jpg', 'ec-lakeside.jpg'],
  }),
  item({
    id: 'dried-flowers', name: 'Dried flower arrangement', step: 'flowers', model: 'driedFlowers', placement: 'surface',
    description: 'Pampas and dried grasses in a tall white vase.', maxQty: 1, availability: 'confirmed',
    seenIn: ['ec-spring.jpg'],
  }),
  item({
    id: 'letter-board', name: 'Personalised letter board', step: 'flowers', model: 'letterBoard', placement: 'surface',
    description: 'Black felt letter board on a wooden easel with your message.', maxQty: 1,
    availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-pink.jpg', 'ec-birthday.jpg'],
  }),

  // ---------------- Balloons & lighting ----------------
  item({
    id: 'balloons', name: 'Balloon clusters', step: 'balloons', model: 'balloons', placement: 'structure',
    description: 'Latex balloon clusters tied to the frame, hung inside, or scattered on the floor.',
    maxQty: 1, availability: 'confirmed', colourSlots: ['balloonA', 'balloonB'],
    seenIn: ['ec-spring.jpg', 'ec-pink.jpg', 'ec-fall-setup.jpg', 'ec-winter.jpg'],
  }),
  item({
    id: 'fairy-lights', name: 'Fairy lights', step: 'balloons', model: 'fairyLights', placement: 'structure',
    description: 'Warm white string lights along the front of the tent and inside the roof.',
    maxQty: 1, availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-night.jpg'],
  }),
  item({
    id: 'light-letters', name: 'Light-up marquee letters', step: 'balloons', model: 'lightLetters', placement: 'outdoor',
    description: 'Free-standing illuminated letters on the ground (for example "MARRY ME").',
    maxQty: 1, availability: 'confirmed', premium: true, seenIn: ['ec-proposal.jpg'],
  }),

  // ---------------- Comfort & accessories ----------------
  item({
    id: 'lamps', name: 'Bedside lamps', step: 'comfort', model: 'lamp', placement: 'surface',
    description: 'Cordless warm-white table lamps. Each needs a table to stand on.',
    maxQty: 4, availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-night.jpg', 'ec-details.jpg'],
  }),
  item({
    id: 'lanterns', name: 'Portable lanterns', step: 'comfort', model: 'lantern', placement: 'surface',
    description: 'Candle-style lanterns for tables and baskets.', maxQty: 2, availability: 'confirmed',
    seenIn: ['ec-pink.jpg', 'ec-fall-setup.jpg', 'ec-proposal.jpg'],
  }),
  item({
    id: 'blankets', name: 'Camping blankets', step: 'comfort', model: 'blanket', placement: 'interior',
    description: 'Extra warm blankets, folded at the foot of the bed and on the loungers.',
    maxQty: 2, availability: 'confirmed',
  }),
  item({
    id: 'outdoor-cushions', name: 'Outdoor chair cushions', step: 'comfort', model: 'cushion', placement: 'outdoor',
    description: 'A cushion on each folding chair.', maxQty: 1, availability: 'confirmed',
    requires: ['folding-chair'], seenIn: ['ec-summertime.jpg'],
  }),
  item({
    id: 'basket', name: 'Woven basket', step: 'comfort', model: 'basket', placement: 'outdoor',
    description: 'Woven basket on the rug, filled with glasses, treats or flowers.', maxQty: 1,
    availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-fall-setup.jpg'],
  }),
  item({
    id: 'serving-tray', name: 'Serving tray', step: 'comfort', model: 'roundTray', placement: 'surface',
    description: 'Round woven serving tray on the coffee table or rug.', maxQty: 1,
    availability: 'confirmed', seenIn: ['ec-spring.jpg', 'ec-blue.jpg'],
  }),

  // ---------------- Entertainment ----------------
  item({
    id: 'projector', name: 'Projector & outdoor movie night', step: 'entertainment', model: 'projector',
    placement: 'outdoor', description: 'Projector, screen and movies, set up facing your seating.',
    maxQty: 1, availability: 'confirmed', price: { amount: 30, unit: 'per booking', note: 'Movies included' },
  }),
  item({
    id: 'board-games', name: 'Board games', step: 'entertainment', model: 'boardGame', placement: 'surface',
    description: 'Family board games, as listed in our basic glamping setup.', maxQty: 1, availability: 'confirmed',
    seenIn: ['ec-spring.jpg'],
  }),
  item({
    id: 'speaker', name: 'Bluetooth speaker', step: 'entertainment', model: 'speaker', placement: 'surface',
    description: 'Subject to stock confirmation.', maxQty: 1, availability: 'request',
  }),

  // ---------------- Food & treats ----------------
  item({ id: 'popcorn', name: 'Popcorn', step: 'food', model: 'popcorn', placement: 'surface', description: 'Popcorn for movie night or snacking.', maxQty: 1, availability: 'confirmed' }),
  item({ id: 'cupcakes', name: 'Cupcakes', step: 'food', model: 'cupcakes', placement: 'surface', description: 'A tray of cupcakes.', maxQty: 1, availability: 'confirmed' }),
  item({ id: 'snacks', name: 'Snacks', step: 'food', model: 'snacks', placement: 'surface', description: 'A bowl of snacks.', maxQty: 1, availability: 'confirmed' }),
  item({ id: 'marshmallows', name: 'Marshmallows & candies', step: 'food', model: 'marshmallows', placement: 'surface', description: 'Marshmallows and candies, as in our basic setup.', maxQty: 1, availability: 'confirmed' }),
  item({ id: 'wine', name: 'Wine and glasses', step: 'food', model: 'wine', placement: 'outdoor', description: 'A bottle of wine and two glasses in a basket (guests 18+).', maxQty: 1, availability: 'confirmed', seenIn: ['ec-spring.jpg'] }),
  item({ id: 'birthday-cake', name: 'Custom birthday cake', step: 'food', placement: 'none', description: 'Size, flavour, design and price are agreed with you on WhatsApp.', maxQty: 1, availability: 'request' }),

  // ---------------- Outdoor cooking (safety zone) ----------------
  item({
    id: 'gas-cooker', name: 'Portable gas cooker', step: 'comfort', model: 'gasCooker', placement: 'safety',
    description: 'Single-burner gas cooker on its own stand, set well away from the tent, bedding and rugs.',
    maxQty: 1, availability: 'confirmed', notes: 'Never placed inside or beside the tent.',
  }),
  item({
    id: 'braai', name: 'Small braai setup', step: 'comfort', model: 'braai', placement: 'safety',
    description: 'A small braai stand, set in the safety zone. Charcoal not included.', maxQty: 1,
    availability: 'confirmed', price: { amount: 5, unit: 'per booking', note: 'Charcoal not included' },
  }),

  // ---------------- Optional experiences (request only) ----------------
  ...([
    ['smores-kit', "S'mores kit"],
    ['picnic-hamper', 'Picnic hamper'],
    ['breakfast-basket', 'Breakfast basket'],
    ['fruit-platter', 'Fruit platter'],
    ['snack-board', 'Snack board'],
    ['hot-drinks', 'Tea or hot chocolate station'],
    ['outdoor-games', 'Outdoor games'],
    ['giant-jenga', 'Giant Jenga'],
    ['conversation-cards', 'Couple conversation cards'],
    ['stargazing', 'Stargazing accessories'],
    ['instant-camera', 'Instant camera'],
    ['photo-props', 'Photography props'],
    ['photo-corner', 'Birthday photo corner'],
    ['extra-lighting', 'Additional outdoor lighting'],
  ] as const).map(([id, name]) =>
    item({
      id, name, step: 'extras', placement: 'none', maxQty: 1, availability: 'request',
      description: 'An idea we are exploring. Ask us and we will confirm if we can offer it.',
    })
  ),
]

export const INVENTORY_BY_ID: Record<string, InventoryItem> = Object.fromEntries(INVENTORY.map((i) => [i.id, i]))

export const getItem = (id: string) => {
  const i = INVENTORY_BY_ID[id]
  if (!i) throw new Error(`Unknown inventory item: ${id}`)
  return i
}

export const itemsForStep = (step: StepId) => INVENTORY.filter((i) => i.step === step)

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  confirmed: 'Confirmed',
  observed: 'Stock to confirm',
  request: 'Ask us',
}
