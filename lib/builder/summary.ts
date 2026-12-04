// Human-readable summary, pricing, reference code and the WhatsApp enquiry
// for a builder configuration.

import { COLOURS, DUVETS, GARLANDS, PATTERNS, RUGS } from '@/data/builder/colours'
import { INVENTORY, InventoryItem, StepId } from '@/data/builder/inventory'
import { PRESETS_BY_ID } from '@/data/builder/presets'
import { TENTS } from '@/data/builder/tents'
import { BALLOON_PLACEMENTS, BuilderConfig, has, qtyOf } from './config'

export type SummaryLine = { label: string; value: string; itemIds: string[] }
export type SummaryGroup = { title: string; lines: SummaryLine[] }

const colourName = (id: string | null | undefined) => (id ? COLOURS[id as keyof typeof COLOURS]?.name ?? id : '')

const selected = (c: BuilderConfig, step: StepId) =>
  INVENTORY.filter((i) => i.step === step && has(c, i.id))

const withQty = (c: BuilderConfig, i: InventoryItem) => {
  const n = qtyOf(c, i.id)
  return i.maxQty > 1 ? `${i.name} × ${n}` : i.name
}

export function summarise(c: BuilderConfig): SummaryGroup[] {
  const tent = TENTS[c.tent]
  const groups: SummaryGroup[] = []
  const line = (label: string, value: string, itemIds: string[] = []) => ({ label, value, itemIds })

  groups.push({ title: 'Tent', lines: [line('Tent', tent.name)] })

  const beds = selected(c, 'sleeping')
  groups.push({
    title: 'Sleeping',
    lines: [
      line('Beds', beds.length ? beds.map((b) => b.name).join(' + ') : 'No beds (lounge setup)', beds.map((b) => b.id)),
      line('Layout', c.mirrored ? 'Bed on the left, loungers on the right' : 'Bed on the right, loungers on the left'),
    ],
  })

  if (beds.length) {
    groups.push({
      title: 'Bedding & colours',
      lines: [
        line('Duvet', DUVETS[c.colours.duvet].name),
        line('Throw blanket', colourName(c.colours.throw)),
        line('Pillows', colourName(c.colours.pillows)),
        ...(has(c, 'decor-cushions')
          ? [line('Cushions', `${colourName(c.colours.cushions)}, ${PATTERNS[c.colours.cushionPattern].name.toLowerCase()}${c.heartCushions ? ', with heart cushions' : ''}`)]
          : []),
      ],
    })
  }

  const seat = selected(c, 'seating')
  groups.push({
    title: 'Seating & tables',
    lines: seat.length ? seat.map((i) => line(i.name, qtyOf(c, i.id) > 1 ? `× ${qtyOf(c, i.id)}` : 'Included', [i.id])) : [line('Seating', 'None selected')],
  })

  const floor = selected(c, 'floor')
  if (floor.length) {
    groups.push({
      title: 'Mats & rugs',
      lines: floor.map((i) => {
        const extra = i.colourSlots?.includes('rug') ? ` (${RUGS[c.colours.rug].name})` : ''
        return line(i.name, `${qtyOf(c, i.id) > 1 ? `× ${qtyOf(c, i.id)}` : 'Included'}${extra}`, [i.id])
      }),
    })
  }

  const flowers = selected(c, 'flowers')
  if (flowers.length) {
    groups.push({
      title: 'Flowers & decorations',
      lines: flowers.map((i) => {
        let v = qtyOf(c, i.id) > 1 ? `× ${qtyOf(c, i.id)}` : 'Included'
        if (i.group === 'bouquet') v = c.flowerType === 'real' ? 'Real flowers' : 'Artificial flowers'
        if (i.id === 'garland') v = GARLANDS[c.colours.garland].name
        if (i.id === 'letter-board') v = `“${c.message}”`
        return line(i.name, v, [i.id])
      }),
    })
  }

  const lights = selected(c, 'balloons')
  if (lights.length) {
    groups.push({
      title: 'Balloons & lighting',
      lines: lights.map((i) => {
        let v = 'Included'
        if (i.id === 'balloons') {
          const cols = [c.colours.balloonA, c.colours.balloonB].filter(Boolean).map(colourName).join(' & ')
          const where = c.balloonPlacements.map((p) => BALLOON_PLACEMENTS.find((b) => b.id === p)?.name.toLowerCase()).join(', ')
          v = `${cols}${where ? ` · ${where}` : ''}`
        }
        if (i.id === 'light-letters') v = `“${c.lightLettersText}”`
        return line(i.name, v, [i.id])
      }),
    })
  }

  for (const [step, title] of [['comfort', 'Comfort & accessories'], ['entertainment', 'Entertainment'], ['food', 'Food & treats'], ['extras', 'Optional experiences (ask us)']] as const) {
    const items = selected(c, step)
    if (items.length) {
      groups.push({ title, lines: items.map((i) => line(i.name, i.id === 'blankets' ? `${colourName(c.colours.blanket)}${qtyOf(c, i.id) > 1 ? ` × ${qtyOf(c, i.id)}` : ''}` : qtyOf(c, i.id) > 1 ? `× ${qtyOf(c, i.id)}` : 'Requested', [i.id])) })
    }
  }
  return groups
}

// --------------------------------------------------------------------
// Pricing: only business-confirmed prices are totalled.
// --------------------------------------------------------------------
export type Pricing = {
  confirmed: { name: string; amount: number; note?: string }[]
  confirmedTotal: number
  needsQuote: boolean
  reference: string
}

export function priceOf(c: BuilderConfig): Pricing {
  const confirmed = INVENTORY.filter((i) => has(c, i.id) && i.price).map((i) => ({
    name: i.name,
    amount: i.price!.amount * qtyOf(c, i.id),
    note: i.price!.note,
  }))
  return {
    confirmed,
    confirmedTotal: confirmed.reduce((a, b) => a + b.amount, 0),
    // The setup itself is always quoted: the builder is not a fixed package.
    needsQuote: true,
    reference:
      c.tent === 'standard'
        ? 'For reference, our Basic Glamping package starts at $50 per tent. Your custom setup is quoted by our team.'
        : 'Large-tent setups are quoted by our team.',
  }
}

// --------------------------------------------------------------------
// Reference code: deterministic, so the same setup always gets the same code.
// --------------------------------------------------------------------
export const stableStringify = (v: unknown): string => {
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(',')}]`
  if (v && typeof v === 'object') {
    return `{${Object.keys(v as object).sort().map((k) => `${JSON.stringify(k)}:${stableStringify((v as Record<string, unknown>)[k])}`).join(',')}}`
  }
  return JSON.stringify(v)
}

export function configReference(c: BuilderConfig): string {
  const s = stableStringify({ ...c, presetId: null })
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const code = (h >>> 0).toString(36).toUpperCase().padStart(7, '0').slice(-6)
  return `EC-${c.tent === 'large' ? 'L' : 'S'}${code}`
}

// --------------------------------------------------------------------
// Share link: the configuration encoded in the URL hash.
// --------------------------------------------------------------------
const toBase64Url = (s: string) => {
  const b64 = typeof btoa === 'function' ? btoa(unescape(encodeURIComponent(s))) : Buffer.from(s, 'utf8').toString('base64')
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
const fromBase64Url = (s: string) => {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/')
  return typeof atob === 'function' ? decodeURIComponent(escape(atob(b64))) : Buffer.from(b64, 'base64').toString('utf8')
}

export const encodeConfig = (c: BuilderConfig) => toBase64Url(JSON.stringify(c))
export const decodeConfig = (s: string): unknown => {
  try {
    return JSON.parse(fromBase64Url(s))
  } catch {
    return null
  }
}

// --------------------------------------------------------------------
// WhatsApp enquiry
// --------------------------------------------------------------------
export type EnquiryDetails = {
  name: string
  whatsapp: string
  date: string
  bookingType: 'Day' | 'Night' | ''
  guests: string
  venue: string
  occasion: string
  notes: string
}

export const EMPTY_ENQUIRY: EnquiryDetails = {
  name: '', whatsapp: '', date: '', bookingType: '', guests: '', venue: '', occasion: '', notes: '',
}

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso || 'Not specified'
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
}

export function buildEnquiryMessage(c: BuilderConfig, d: EnquiryDetails, shareUrl?: string): string {
  const ref = configReference(c)
  const preset = c.presetId ? PRESETS_BY_ID[c.presetId] : null
  const price = priceOf(c)
  const lines: string[] = [
    'Hello Exquisite Camping,',
    '',
    'I designed a glamping setup with the online builder and would like a quotation.',
    '',
    `Reference: ${ref}`,
    ...(preset ? [`Started from: ${preset.name} preset (${preset.photoFile})`] : []),
    '',
    `Name: ${d.name.trim()}`,
    `WhatsApp: ${d.whatsapp.trim()}`,
    `Preferred date: ${formatDate(d.date)}`,
    `Booking type: ${d.bookingType || 'Not specified'}`,
    `Guests: ${d.guests || 'Not specified'}`,
    `Venue: ${d.venue || 'Not sure yet'}`,
    `Occasion: ${d.occasion || 'Not specified'}`,
    '',
    '*My setup*',
  ]
  for (const g of summarise(c)) {
    lines.push(`${g.title}:`)
    for (const l of g.lines) lines.push(`- ${l.label}${l.value && l.value !== 'Included' ? `: ${l.value}` : ''}`)
  }
  lines.push('')
  if (price.confirmed.length) {
    lines.push('Listed add-on prices:')
    for (const p of price.confirmed) lines.push(`- ${p.name}: $${p.amount}${p.note ? ` (${p.note.toLowerCase()})` : ''}`)
  }
  lines.push('Everything else: custom quotation required.')
  if (has(c, 'birthday-cake')) lines.push('I would also like to discuss a custom birthday cake (size, flavour, design and price).')
  lines.push(`Additional notes: ${d.notes.trim() || 'None'}`)
  if (shareUrl) {
    lines.push('', `View my setup: ${shareUrl}`)
  }
  lines.push('', 'I understand this is an enquiry. Please confirm availability, the final price and the next steps. Thank you.')
  return lines.join('\n')
}

export const CAKE_ENQUIRY_MESSAGE =
  'Hello Exquisite Camping,\n\nI would like to enquire about a custom birthday cake for my booking.\n\nDate:\nNumber of guests:\nSize:\nFlavour:\nDesign ideas:\n\nPlease let me know the options and pricing. Thank you.'
