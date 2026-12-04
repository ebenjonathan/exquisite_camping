import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PRESETS } from '@/data/builder/presets'
import { INVENTORY } from '@/data/builder/inventory'
import { CLEARANCE, TENTS } from '@/data/builder/tents'
import { BLANK_CONFIG, BuilderConfig } from '@/lib/builder/config'
import { boundsOf, computeLayout, distanceToRect, rectsOverlap, tentRect } from '@/lib/builder/layout'
import { limitFor, setQty, switchTent, tentFits } from '@/lib/builder/rules'

// Everything that can physically be chosen, maxed out where the rules allow.
const maxedConfig = (tent: 'standard' | 'large'): BuilderConfig => {
  let c: BuilderConfig = { ...BLANK_CONFIG, tent, qty: {}, balloonPlacements: ['front-corners', 'apex', 'ceiling', 'floor'] }
  for (const item of INVENTORY) {
    const lim = limitFor(c, item.id)
    if (lim.max > 0) c = setQty(c, item.id, lim.max)
  }
  return c
}

const configs: [string, BuilderConfig][] = [
  ['blank', BLANK_CONFIG],
  ...PRESETS.map((p) => [`preset ${p.id}`, p.config] as [string, BuilderConfig]),
  ['maxed standard', maxedConfig('standard')],
  ['maxed large', maxedConfig('large')],
  ['maxed large mirrored', { ...maxedConfig('large'), mirrored: true }],
]

for (const [name, config] of configs) {
  test(`${name}: furniture never overlaps`, () => {
    const layout = computeLayout(config)
    const solid = layout.placed.filter((p) => p.footprint && !p.flat)
    for (let i = 0; i < solid.length; i++) {
      for (let j = i + 1; j < solid.length; j++) {
        const a = boundsOf(solid[i])!
        const b = boundsOf(solid[j])!
        assert.ok(!rectsOverlap(a, b, 0.01), `${solid[i].key} overlaps ${solid[j].key}`)
      }
    }
  })

  test(`${name}: interior items stay inside the walls and clear of the entrance`, () => {
    const layout = computeLayout(config)
    const { width, depth } = layout.tent
    for (const p of layout.placed.filter((p) => p.zone === 'interior' && p.footprint && !p.flat)) {
      const r = boundsOf(p)!
      assert.ok(r.x - r.w / 2 >= -width / 2 - 1e-6, `${p.key} crosses the left wall`)
      assert.ok(r.x + r.w / 2 <= width / 2 + 1e-6, `${p.key} crosses the right wall`)
      assert.ok(r.z - r.d / 2 >= -depth / 2 - 1e-6, `${p.key} crosses the back wall`)
      assert.ok(r.z + r.d / 2 <= depth / 2 - CLEARANCE.entrance + 0.05, `${p.key} blocks the entrance`)
    }
  })

  test(`${name}: outdoor furniture stays outside the tent`, () => {
    const layout = computeLayout(config)
    const t = { x: 0, z: 0, w: layout.tent.width, d: layout.tent.depth }
    for (const p of layout.placed.filter((p) => p.zone === 'outdoor' && p.footprint && !p.flat)) {
      assert.ok(!rectsOverlap(boundsOf(p)!, t), `${p.key} is inside the tent`)
    }
  })

  test(`${name}: gas cooker and braai keep their safety clearance`, () => {
    const layout = computeLayout(config)
    const heaters = layout.placed.filter((p) => p.zone === 'safety')
    const others = layout.placed.filter((p) => p.footprint && p.zone !== 'safety')
    for (const h of heaters) {
      assert.ok(distanceToRect(h.pos[0], h.pos[2], tentRect(layout.tent)) >= CLEARANCE.heaterSafety, `${h.key} too close to the tent`)
      for (const o of others) {
        assert.ok(distanceToRect(h.pos[0], h.pos[2], boundsOf(o)!) >= CLEARANCE.heaterToRug, `${h.key} too close to ${o.key}`)
      }
    }
  })

  test(`${name}: every object rests on the ground or a surface`, () => {
    const layout = computeLayout(config)
    for (const p of layout.placed) {
      if (p.zone === 'structure') continue
      assert.ok(p.pos[1] >= 0 && p.pos[1] < 0.75, `${p.key} floats at y=${p.pos[1]}`)
    }
  })
}

test('presets reproduce their photographs without errors', () => {
  for (const p of PRESETS) {
    const layout = computeLayout(p.config)
    assert.deepEqual(layout.issues.filter((i) => i.level === 'error'), [], p.id)
  }
})

test('the red & blush preset puts the bed back-right and loungers on the left', () => {
  const layout = computeLayout(PRESETS[0].config)
  const bed = layout.placed.find((p) => p.key === 'double-bed')!
  const loungers = layout.placed.filter((p) => p.itemId === 'lounger')
  assert.ok(bed.pos[0] > 0 && bed.pos[2] < 0)
  assert.equal(loungers.length, 2)
  for (const l of loungers) assert.ok(l.pos[0] < 0)
  const roses = layout.placed.find((p) => p.key === 'bouquet')!
  assert.equal(roses.props?.surface, 'bedside')
})

test('standard tent cannot take a double, a single, two loungers and a bedside table', () => {
  let c: BuilderConfig = { ...BLANK_CONFIG, qty: { 'double-bed': 1, 'single-bed': 1, 'bedside-table': 1 } }
  assert.equal(limitFor(c, 'lounger').max, 0)
  assert.match(limitFor(c, 'lounger').reason ?? '', /large tent/)
  c = { ...c, tent: 'large' }
  assert.equal(limitFor(c, 'lounger').max, 2)
})

test('switching to the standard tent removes what no longer fits', () => {
  const big: BuilderConfig = { ...BLANK_CONFIG, tent: 'large', qty: { 'double-bed': 1, 'single-bed': 1, lounger: 2, 'bedside-table': 1 } }
  const { config, removed } = switchTent(big, 'standard')
  assert.ok(tentFits(config, 'standard'))
  assert.ok(removed.length > 0)
})

test('lamps are limited by the number of free table slots', () => {
  const noTables: BuilderConfig = { ...BLANK_CONFIG, qty: { 'double-bed': 1 } }
  assert.equal(limitFor(noTables, 'lamps').max, 0)
  const oneTable = setQty(noTables, 'bedside-table', 1)
  assert.equal(limitFor(oneTable, 'lamps').max, 3)
})

test('only one bouquet type can be selected', () => {
  let c = setQty(BLANK_CONFIG, 'flowers-roses', 1)
  c = setQty(c, 'flowers-garden', 1)
  assert.equal(c.qty['flowers-roses'], undefined)
  assert.equal(c.qty['flowers-garden'], 1)
})

test('items that need something else are dropped with it', () => {
  let c = setQty(BLANK_CONFIG, 'outdoor-cushions', 1)
  assert.equal(c.qty['outdoor-cushions'], 1)
  c = setQty(c, 'folding-chair', 0)
  assert.equal(c.qty['outdoor-cushions'], undefined)
})

test('tent specs are internally consistent', () => {
  for (const t of Object.values(TENTS)) {
    assert.ok(t.ridgeHeight > t.wallHeight)
    assert.ok(t.width > 0 && t.depth > 0)
  }
  assert.ok(TENTS.large.width > TENTS.standard.width)
})
