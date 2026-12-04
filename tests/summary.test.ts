import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PRESETS } from '@/data/builder/presets'
import { BLANK_CONFIG, sanitiseConfig } from '@/lib/builder/config'
import { setQty } from '@/lib/builder/rules'
import {
  EMPTY_ENQUIRY, buildEnquiryMessage, configReference, decodeConfig, encodeConfig, priceOf, summarise,
} from '@/lib/builder/summary'

const details = { ...EMPTY_ENQUIRY, name: 'Test Guest', whatsapp: '+263 77 000 0000', date: '2027-03-14', bookingType: 'Night' as const, guests: '2', venue: 'Haka Game Park (Msasa)', occasion: 'Birthday' }

test('reference codes are stable and change with the setup', () => {
  const a = configReference(BLANK_CONFIG)
  assert.equal(a, configReference({ ...BLANK_CONFIG }))
  assert.match(a, /^EC-S[0-9A-Z]{6}$/)
  assert.notEqual(a, configReference(setQty(BLANK_CONFIG, 'lounger', 2)))
})

test('only confirmed prices are totalled; the rest needs a quote', () => {
  let c = setQty(BLANK_CONFIG, 'projector', 1)
  c = setQty(c, 'braai', 1)
  const p = priceOf(c)
  assert.equal(p.confirmedTotal, 35)
  assert.ok(p.needsQuote)
  assert.equal(priceOf(BLANK_CONFIG).confirmedTotal, 0)
})

test('the WhatsApp message carries the whole setup and never claims a confirmed booking', () => {
  const preset = PRESETS[0]
  const msg = buildEnquiryMessage(preset.config, details)
  assert.match(msg, /Reference: EC-S/)
  assert.match(msg, /Red & blush romantic preset/)
  assert.match(msg, /Double bed/)
  assert.match(msg, /Throw blanket: Red/)
  assert.match(msg, /Reclining lounge chair: × 2/)
  assert.match(msg, /custom quotation required/i)
  assert.match(msg, /Please confirm availability/)
  assert.doesNotMatch(msg, /booking (is )?confirmed/i)
})

test('cake requests are flagged for a WhatsApp conversation', () => {
  const msg = buildEnquiryMessage(setQty(BLANK_CONFIG, 'birthday-cake', 1), details)
  assert.match(msg, /custom birthday cake/i)
})

test('share links round-trip and are sanitised', () => {
  const c = PRESETS[1].config
  const back = sanitiseConfig(decodeConfig(encodeConfig(c)))
  assert.deepEqual(back, c)
  const tampered = sanitiseConfig({ ...c, qty: { 'double-bed': 9, 'not-a-thing': 3 } })
  assert.deepEqual(tampered?.qty, { 'double-bed': 1 })
  assert.equal(sanitiseConfig({ v: 2 }), null)
  assert.equal(decodeConfig('%%%'), null)
})

test('the summary lists every step that has selections', () => {
  const titles = summarise(PRESETS[0].config).map((g) => g.title)
  for (const t of ['Tent', 'Sleeping', 'Bedding & colours', 'Seating & tables', 'Mats & rugs', 'Flowers & decorations', 'Balloons & lighting']) {
    assert.ok(titles.includes(t), t)
  }
})
