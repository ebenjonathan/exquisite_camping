'use client'

import type { ReactNode } from 'react'
import type { InventoryItem } from '@/data/builder/inventory'
import { Tag } from '@/components/ui/bits'
import { IconCheck, IconMinus, IconPlus } from '@/components/ui/Icons'

export function ItemRow({
  item, qty, max, reason, onChange, highlight, children,
}: {
  item: InventoryItem
  qty: number
  max: number
  reason?: string
  onChange: (n: number) => void
  highlight?: boolean
  children?: ReactNode
}) {
  const single = item.maxQty === 1
  const selected = qty > 0
  const canAdd = qty < max
  const id = `item-${item.id}`
  return (
    <div
      id={id}
      className={`rounded-md border bg-white transition-[border-color,box-shadow] duration-200 ${selected ? 'border-ink-900/70' : 'border-line'} ${highlight ? 'ring-2 ring-ember-600 ring-offset-2 ring-offset-canvas-50' : ''}`}
    >
      <div className="flex items-start gap-3 p-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-ink-900">{item.name}</span>
            <Tag kind={item.availability} />
            {item.price && <Tag kind="price">${item.price.amount}</Tag>}
          </div>
          <p className="t-small mt-1 text-ink-500">{item.description}</p>
          {!canAdd && reason && qty === 0 && (
            <p className="t-small mt-1.5 font-medium text-ember-700" role="note">{reason}</p>
          )}
          {!canAdd && reason && qty > 0 && item.maxQty > 1 && (
            <p className="t-small mt-1.5 text-ink-500" role="note">{reason}</p>
          )}
        </div>
        {single ? (
          <button
            type="button"
            aria-pressed={selected}
            aria-label={`${selected ? 'Remove' : 'Add'} ${item.name}`}
            disabled={!selected && !canAdd}
            onClick={() => onChange(selected ? 0 : 1)}
            className={`focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40 ${selected ? 'border-ink-900 bg-ink-900 text-canvas-50' : 'border-ink-900/25 text-ink-900 hover:border-ink-900'}`}
          >
            {selected ? <IconCheck /> : <IconPlus />}
          </button>
        ) : (
          <Stepper label={item.name} value={qty} max={max} onChange={onChange} />
        )}
      </div>
      {children && selected && <div className="border-t border-line px-4 py-4">{children}</div>}
    </div>
  )
}

export function Stepper({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex shrink-0 items-center gap-1" role="group" aria-label={`${label} quantity`}>
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= 0} onClick={() => onChange(value - 1)}
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-ink-900/25 text-ink-900 hover:border-ink-900 disabled:opacity-35">
        <IconMinus />
      </button>
      <output className="tabular w-7 text-center text-lg font-semibold text-ink-900" aria-live="polite">{value}</output>
      <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-ink-900/25 text-ink-900 hover:border-ink-900 disabled:opacity-35">
        <IconPlus />
      </button>
    </div>
  )
}

export type SwatchOption = { id: string; name: string; hex: string; note?: string }

export function Swatches({ legend, value, options, onChange, extra, allowNone }: { legend: string; value: string | null; options: SwatchOption[]; onChange: (id: string | null) => void; extra?: SwatchOption[]; allowNone?: string }) {
  const render = (list: SwatchOption[]) => (
    <div className="flex flex-wrap gap-2">
      {list.map((o) => {
        const on = value === o.id
        return (
          <label key={o.id} className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-sm transition-colors ${on ? 'border-ink-900 bg-white font-semibold text-ink-900' : 'border-line bg-white/70 text-ink-700 hover:border-ink-900/50'}`}>
            <input type="radio" className="sr-only" name={legend} checked={on} onChange={() => onChange(o.id)} />
            <span className="h-7 w-7 rounded-full border border-black/10" style={{ background: o.hex }} aria-hidden="true" />
            {o.name}
          </label>
        )
      })}
    </div>
  )
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      {allowNone && (
        <label className={`mb-2 mr-2 inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-sm ${value === null ? 'border-ink-900 bg-white font-semibold' : 'border-line bg-white/70'}`}>
          <input type="radio" className="sr-only" name={legend} checked={value === null} onChange={() => onChange(null)} />
          {allowNone}
        </label>
      )}
      {render(options)}
      {extra && extra.length > 0 && (
        <div className="mt-3">
          <p className="t-small mb-2 text-ink-500">Seen in our photos · <span className="font-semibold text-earth-600">stock to confirm</span></p>
          {render(extra)}
        </div>
      )}
    </fieldset>
  )
}

export function Segmented<T extends string>({ legend, value, options, onChange }: { legend: string; value: T; options: { id: T; name: string; hint?: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map((o) => (
          <label key={o.id} className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[48px] cursor-pointer flex-col justify-center rounded-md border px-3 py-2 text-center text-sm transition-colors ${value === o.id ? 'border-ink-900 bg-ink-900 text-canvas-50' : 'border-line bg-white text-ink-900 hover:border-ink-900/50'}`}>
            <input type="radio" className="sr-only" name={legend} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span className="font-semibold">{o.name}</span>
            {o.hint && <span className={`text-xs ${value === o.id ? 'text-canvas-200' : 'text-ink-500'}`}>{o.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function CapacityMeter({ used, available, label }: { used: number; available: number; label: string }) {
  const pct = Math.min(100, (used / available) * 100)
  const over = used > available + 1e-6
  return (
    <div className="rounded-md bg-canvas-100 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold text-ink-900">{label}</span>
        <span className={`tabular text-sm ${over ? 'font-semibold text-ember-700' : 'text-ink-500'}`}>
          {used.toFixed(2)} m of {available.toFixed(2)} m
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-canvas-300/60" role="meter" aria-valuemin={0} aria-valuemax={available} aria-valuenow={Number(used.toFixed(2))} aria-label={label}>
        <div className={`h-full rounded-full transition-[width] duration-300 ease-out ${over ? 'bg-ember-600' : 'bg-bush-600'}`} style={{ width: `${pct}%` }} />
      </div>
      <p className="t-small mt-2 text-ink-500">Beds, loungers and the bedside table share the back wall.</p>
    </div>
  )
}
