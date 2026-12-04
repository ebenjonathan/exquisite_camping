'use client'

import { PRESETS_BY_ID } from '@/data/builder/presets'
import type { BuilderConfig } from '@/lib/builder/config'
import type { Issue } from '@/lib/builder/layout'
import { configReference, priceOf, summarise } from '@/lib/builder/summary'
import { IconAlert } from '@/components/ui/Icons'

export default function Summary({ config, issues, compact = false }: { config: BuilderConfig; issues: Issue[]; compact?: boolean }) {
  const groups = summarise(config)
  const price = priceOf(config)
  const preset = config.presetId ? PRESETS_BY_ID[config.presetId] : null
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="t-eyebrow">Configuration reference</p>
        <p className="tabular font-mono text-sm font-semibold text-ink-900">{configReference(config)}</p>
      </div>
      {preset && <p className="t-small -mt-3 text-ink-500">Started from the <strong className="text-ink-900">{preset.name}</strong> preset ({preset.photoFile}).</p>}

      {issues.length > 0 && (
        <ul className="flex flex-col gap-2" aria-live="polite">
          {issues.map((i) => (
            <li key={i.itemId + i.message} className="flex gap-2 rounded-md bg-ember-100/70 p-3 text-sm text-ember-700">
              <IconAlert size={18} className="mt-0.5 shrink-0" /> {i.message}
            </li>
          ))}
        </ul>
      )}

      <dl className="flex flex-col divide-y divide-line">
        {groups.map((g) => (
          <div key={g.title} className={`grid gap-1 ${compact ? 'py-2.5' : 'py-3.5'} sm:grid-cols-[9.5rem_1fr]`}>
            <dt className="text-sm font-semibold text-ink-900">{g.title}</dt>
            <dd className="text-sm text-ink-700">
              <ul className="flex flex-col gap-0.5">
                {g.lines.map((l) => (
                  <li key={l.label}>{l.label}{l.value && l.value !== 'Included' && l.value !== 'Requested' ? <span className="text-ink-500"> · {l.value}</span> : null}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="rounded-md bg-canvas-100 p-4">
        <p className="text-sm font-semibold text-ink-900">Price</p>
        {price.confirmed.length > 0 && (
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {price.confirmed.map((p) => (
              <li key={p.name} className="flex justify-between gap-3"><span>{p.name}{p.note ? <span className="text-ink-500"> ({p.note.toLowerCase()})</span> : null}</span><span className="tabular font-semibold">${p.amount}</span></li>
            ))}
          </ul>
        )}
        <p className="mt-2 text-sm font-semibold text-ember-700">Custom quotation required.</p>
        <p className="t-small mt-1 text-ink-500">{price.reference} We show a price only where it has been confirmed. Venue entrance fees are paid separately to the venue.</p>
      </div>
    </div>
  )
}
