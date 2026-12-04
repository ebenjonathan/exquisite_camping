// Compatibility and capacity rules for the builder UI.
// Limits come from the inventory (stock, groups, requirements) and from the
// spatial engine (does it physically fit?), so the UI never offers a choice
// that would produce an impossible arrangement.

import { INVENTORY, INVENTORY_BY_ID } from '@/data/builder/inventory'
import { TENTS, TentId } from '@/data/builder/tents'
import type { BuilderConfig } from './config'
import { has, qtyOf } from './config'
import { backRowRequirement, computeLayout } from './layout'

export type Limit = { max: number; reason?: string }

const withQty = (c: BuilderConfig, id: string, n: number): BuilderConfig => {
  const qty = { ...c.qty }
  if (n <= 0) delete qty[id]
  else qty[id] = n
  return { ...c, qty }
}

const errorsFor = (c: BuilderConfig, id: string) =>
  computeLayout(c).issues.filter((i) => i.level === 'error' && (i.itemId === id || i.itemId === 'tent'))

// The highest quantity of `id` the customer can choose right now.
export function limitFor(c: BuilderConfig, id: string): Limit {
  const item = INVENTORY_BY_ID[id]
  if (!item) return { max: 0, reason: 'Not available' }

  if (item.requires && !item.requires.some((r) => has(c, r))) {
    const names = item.requires.map((r) => INVENTORY_BY_ID[r]?.name.toLowerCase()).join(' or ')
    return { max: 0, reason: `Needs a ${names}` }
  }

  const current = qtyOf(c, id)
  let max = current
  let reason: string | undefined
  for (let n = current + 1; n <= item.maxQty; n++) {
    const next = withQty(c, id, n)
    const before = errorsFor(c, id).length
    if (errorsFor(next, id).length > before) {
      reason = spaceReason(c, id)
      break
    }
    max = n
  }
  if (max === item.maxQty && max > current) reason = undefined
  if (max === current && current === item.maxQty) reason = item.maxQty > 1 ? `Up to ${item.maxQty}` : undefined
  return { max, reason }
}

const spaceReason = (c: BuilderConfig, id: string) => {
  const item = INVENTORY_BY_ID[id]
  if (item.placement === 'interior') {
    return c.tent === 'standard'
      ? 'No more room in the standard tent. Try the large tent.'
      : 'No more room along the tent wall.'
  }
  if (item.placement === 'surface') return 'Needs a free table. Add a side table or foldable table.'
  return 'No more room'
}

// Can a tent hold the current interior selection?
export const tentFits = (c: BuilderConfig, tent: TentId) =>
  backRowRequirement(c) <= TENTS[tent].width + 1e-6

// Apply a quantity change and repair anything that no longer makes sense
// (group exclusivity, requirements). Spatial overflow is never silently
// "fixed"; the UI prevents it with limitFor().
export function setQty(c: BuilderConfig, id: string, n: number): BuilderConfig {
  const item = INVENTORY_BY_ID[id]
  if (!item) return c
  let next = withQty(c, id, Math.max(0, Math.min(n, item.maxQty)))
  if (n > 0 && item.group) {
    for (const other of INVENTORY) {
      if (other.group === item.group && other.id !== id) next = withQty(next, other.id, 0)
    }
  }
  // Drop items whose requirement just disappeared.
  for (const other of INVENTORY) {
    if (other.requires && has(next, other.id) && !other.requires.some((r) => has(next, r))) {
      next = withQty(next, other.id, 0)
    }
  }
  return { ...next, presetId: next.presetId }
}

// Switching tent: if the interior no longer fits the smaller tent, remove
// loungers, then the single bed, until it does, and report what changed.
export function switchTent(c: BuilderConfig, tent: TentId): { config: BuilderConfig; removed: string[] } {
  let next: BuilderConfig = { ...c, tent }
  const removed: string[] = []
  const order = ['lounger', 'lounger', 'single-bed', 'bedside-table']
  for (const id of order) {
    if (tentFits(next, tent)) break
    if (has(next, id)) {
      next = withQty(next, id, qtyOf(next, id) - 1)
      removed.push(INVENTORY_BY_ID[id].name)
    }
  }
  return { config: next, removed }
}
