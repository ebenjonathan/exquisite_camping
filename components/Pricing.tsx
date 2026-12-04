import { EXTRAS, PACKAGES, VENUE_ACTIVITIES, VENUE_FEES } from '@/constants'

type Row = { name: string; detail?: string; price: string }

function Column({ step, title, payTo, rows, footnote }: { step: string; title: string; payTo: string; rows: Row[]; footnote: string }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline gap-3 border-b-2 border-ink-900 pb-3">
        <span className="font-display text-2xl text-ember-600 tabular">{step}</span>
        <div>
          <h3 className="t-h4">{title}</h3>
          <p className="t-small text-ink-500">{payTo}</p>
        </div>
      </div>
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li key={`${r.name}-${r.detail ?? ''}`} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <span>
              <span className="text-[15px] text-ink-900">{r.name}</span>
              {r.detail && <span className="t-small block text-ink-500">{r.detail}</span>}
            </span>
            <span className="tabular whitespace-nowrap text-right text-[15px] font-semibold text-ink-900">{r.price}</span>
          </li>
        ))}
      </ul>
      <p className="t-small mt-3 text-ink-500">{footnote}</p>
    </div>
  )
}

export default function Pricing() {
  return (
    <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
      <Column step="1" title="Your package" payTo="Paid to Exquisite Camping"
        rows={PACKAGES.map((p) => ({ name: p.name, price: p.priceNote ? `${p.price} / ${p.priceNote.replace('per ', '')}` : p.price }))}
        footnote="Prices in USD. Inclusions vary by package." />
      <Column step="2" title="Optional extras" payTo="Paid to Exquisite Camping"
        rows={EXTRAS.map((e) => ({ name: e.name, detail: e.note, price: e.price }))}
        footnote="Not included in package prices. Add them to your enquiry." />
      <Column step="3" title="Venue entrance" payTo="Paid to the venue"
        rows={VENUE_FEES.flatMap((v) => v.fees.map((f) => ({ name: f.name, detail: v.venue, price: f.price })))}
        footnote="Indicative, set by the venue and subject to change." />
      <Column step="4" title="Venue activities" payTo="Arranged with the venue"
        rows={VENUE_ACTIVITIES.map((a) => ({ name: a.name, detail: a.venue, price: a.price }))}
        footnote="Not part of our packages. Confirmed before your booking." />
    </div>
  )
}
