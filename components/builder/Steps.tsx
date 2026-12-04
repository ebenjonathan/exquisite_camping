'use client'

import {
  BALLOON_CONFIRMED, BALLOON_OBSERVED, COLOURS, ColourId, DUVETS, GARLANDS, PATTERNS, RUGS, TEXTILE_CONFIRMED, TEXTILE_OBSERVED,
} from '@/data/builder/colours'
import { INVENTORY_BY_ID, StepId, itemsForStep } from '@/data/builder/inventory'
import { TENTS, TentId } from '@/data/builder/tents'
import { BALLOON_PLACEMENTS, BuilderColours, BuilderConfig, LIGHT_LETTERS_MAX, MESSAGE_MAX, has, qtyOf } from '@/lib/builder/config'
import { backRowRequirement } from '@/lib/builder/layout'
import { limitFor, tentFits } from '@/lib/builder/rules'
import { CAKE_ENQUIRY_MESSAGE } from '@/lib/builder/summary'
import { whatsappLink } from '@/constants'
import { IconAlert, IconWhatsApp } from '@/components/ui/Icons'
import { Tag } from '@/components/ui/bits'
import { CapacityMeter, ItemRow, Segmented, SwatchOption, Swatches } from './controls'

export const STEPS: { id: StepId; name: string; title: string; intro: string }[] = [
  { id: 'tent', name: 'Tent', title: 'Choose your tent', intro: 'Both are our cream canvas air tents. The large tent has an extra bay and more wall space.' },
  { id: 'sleeping', name: 'Beds', title: 'Sleeping arrangement', intro: 'Beds sit against the back wall, as in our setups. We only offer combinations that fit.' },
  { id: 'bedding', name: 'Bedding', title: 'Bedding and colours', intro: 'Pick the duvet, throw, pillows and cushions. The scene updates as you choose.' },
  { id: 'seating', name: 'Seating', title: 'Seating and furniture', intro: 'Reclining loungers go inside. Folding chairs and tables make an outdoor lounge in front.' },
  { id: 'floor', name: 'Rugs', title: 'Mats and floor decoration', intro: 'Layer the groundsheet, rugs and pillows in front of the open entrance.' },
  { id: 'flowers', name: 'Flowers', title: 'Flowers and decorations', intro: 'Arrangements go on a table where there is one, as in our photos.' },
  { id: 'balloons', name: 'Balloons', title: 'Balloons and lighting', intro: 'Balloons are tied to the frame, hung inside or scattered on the floor. Switch to Evening to see the lights.' },
  { id: 'comfort', name: 'Comfort', title: 'Comfort and accessories', intro: 'Lamps and lanterns need a table to stand on. Cooking equipment always goes in a separate safety zone.' },
  { id: 'entertainment', name: 'Fun', title: 'Entertainment', intro: 'Our movie night sets up a screen facing your seating.' },
  { id: 'food', name: 'Treats', title: 'Food and treats', intro: 'Treats are placed on the coffee or foldable table.' },
  { id: 'extras', name: 'Extras', title: 'Optional experiences', intro: 'Ideas we are exploring. They are not confirmed products. Tick any you would like and we will tell you what we can offer.' },
  { id: 'details', name: 'Review', title: 'Review and send', intro: 'Check your setup, then send it to us on WhatsApp for a quotation.' },
]

type Ctx = {
  config: BuilderConfig
  setQty: (id: string, n: number) => void
  setColours: (c: Partial<BuilderColours>) => void
  patch: (p: Partial<BuilderConfig>) => void
  switchTent: (t: TentId) => void
  highlight: string | null
}

const swatchesFor = (ids: ColourId[]): SwatchOption[] => ids.map((id) => ({ id, name: COLOURS[id].name, hex: COLOURS[id].hex }))

function Items({ ctx, ids, render }: { ctx: Ctx; ids: string[]; render?: Record<string, React.ReactNode> }) {
  return (
    <div className="flex flex-col gap-3">
      {ids.map((id) => {
        const item = INVENTORY_BY_ID[id]
        const lim = limitFor(ctx.config, id)
        return (
          <ItemRow key={id} item={item} qty={qtyOf(ctx.config, id)} max={lim.max} reason={lim.reason} onChange={(n) => ctx.setQty(id, n)} highlight={ctx.highlight === id}>
            {render?.[id]}
          </ItemRow>
        )
      })}
    </div>
  )
}

export function StepContent({ step, ctx }: { step: StepId; ctx: Ctx }) {
  const { config } = ctx
  const tent = TENTS[config.tent]
  const backRow = <CapacityMeter label="Back wall in use" used={backRowRequirement(config)} available={tent.width} />

  switch (step) {
    case 'tent':
      return (
        <div className="grid gap-3">
          {(Object.keys(TENTS) as TentId[]).map((id) => {
            const t = TENTS[id]
            const on = config.tent === id
            const fits = tentFits(config, id)
            return (
              <button key={id} type="button" aria-pressed={on} onClick={() => ctx.switchTent(id)}
                className={`focus-ring rounded-md border p-5 text-left transition-colors ${on ? 'border-ink-900 bg-white' : 'border-line bg-white/70 hover:border-ink-900/50'}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="t-h4">{t.name}</span>
                  <Tag kind="confirmed" />
                </div>
                <p className="t-small mt-1.5 text-ink-700">{t.summary}</p>
                <dl className="t-small mt-3 grid grid-cols-3 gap-2 text-ink-500">
                  <div><dt>Floor</dt><dd className="tabular font-semibold text-ink-900">{t.width} × {t.depth} m</dd></div>
                  <div><dt>Ridge</dt><dd className="tabular font-semibold text-ink-900">{t.ridgeHeight} m</dd></div>
                  <div><dt>Sleeps</dt><dd className="font-semibold text-ink-900">{t.sleeps}</dd></div>
                </dl>
                {!fits && !on && <p className="t-small mt-2 text-ember-700">Switching will remove items that don&apos;t fit.</p>}
              </button>
            )
          })}
        </div>
      )

    case 'sleeping':
      return (
        <div className="flex flex-col gap-5">
          {backRow}
          <Items ctx={ctx} ids={['double-bed', 'single-bed']} />
          <Segmented legend="Layout" value={config.mirrored ? 'left' : 'right'} onChange={(v) => ctx.patch({ mirrored: v === 'left' })}
            options={[{ id: 'right', name: 'Bed on the right', hint: 'Loungers on the left' }, { id: 'left', name: 'Bed on the left', hint: 'Loungers on the right' }]} />
        </div>
      )

    case 'bedding': {
      const anyBed = has(config, 'double-bed') || has(config, 'single-bed')
      if (!anyBed) return <Notice>No beds selected. Add a bed in the Beds step to choose bedding.</Notice>
      return (
        <div className="flex flex-col gap-7">
          <Swatches legend="Duvet" value={config.colours.duvet} onChange={(v) => ctx.setColours({ duvet: v as never })}
            options={[]} extra={Object.values(DUVETS).map((d) => ({ id: d.id, name: d.name, hex: d.pattern === 'botanical' ? 'linear-gradient(135deg,#F4EFE6 40%,#3E6FB8 40% 55%,#E06A2C 55% 70%,#F4EFE6 70%)' : d.base }))} />
          <Swatches legend="Throw blanket" value={config.colours.throw} onChange={(v) => ctx.setColours({ throw: v as ColourId })} options={swatchesFor(TEXTILE_CONFIRMED)} extra={swatchesFor(TEXTILE_OBSERVED)} />
          <Swatches legend="Pillows" value={config.colours.pillows} onChange={(v) => ctx.setColours({ pillows: v as ColourId })} options={swatchesFor([...TEXTILE_CONFIRMED, 'white'])} extra={swatchesFor(TEXTILE_OBSERVED)} />
          <Swatches legend="Decorative cushions" value={config.colours.cushions} onChange={(v) => ctx.setColours({ cushions: v as ColourId })} options={swatchesFor(TEXTILE_CONFIRMED)} extra={swatchesFor(TEXTILE_OBSERVED)} />
          <fieldset>
            <legend className="field-label">Cushion print</legend>
            <div className="flex flex-wrap gap-2">
              {Object.values(PATTERNS).map((p) => (
                <label key={p.id} className={`focus-within:ring-2 focus-within:ring-ember-600 inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-sm ${config.colours.cushionPattern === p.id ? 'border-ink-900 bg-white font-semibold' : 'border-line bg-white/70'}`}>
                  <input type="radio" className="sr-only" name="pattern" checked={config.colours.cushionPattern === p.id} onChange={() => ctx.setColours({ cushionPattern: p.id })} />
                  {p.name}
                </label>
              ))}
            </div>
            <p className="t-small mt-2 text-ink-500">Prints are as seen in our photos.</p>
          </fieldset>
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-ink-900">
            <input type="checkbox" className="h-5 w-5 accent-ember-600" checked={config.heartCushions} onChange={(e) => ctx.patch({ heartCushions: e.target.checked })} />
            Include heart-shaped cushions <Tag kind="confirmed" />
          </label>
          <Items ctx={ctx} ids={['decor-cushions']} />
        </div>
      )
    }

    case 'seating':
      return (
        <div className="flex flex-col gap-4">
          {backRow}
          <Items ctx={ctx} ids={['lounger', 'bedside-table', 'folding-chair', 'coffee-table', 'foldable-table', 'x-side-table']} />
        </div>
      )

    case 'floor':
      return (
        <div className="flex flex-col gap-5">
          <Items ctx={ctx} ids={['outdoor-mat', 'standard-mat', 'shag-rug', 'inside-rug', 'floor-pillows']} />
          {(has(config, 'shag-rug') || has(config, 'inside-rug')) && (
            <Swatches legend="Rug colour" value={config.colours.rug} onChange={(v) => ctx.setColours({ rug: v as never })} options={[]}
              extra={Object.values(RUGS).map((r) => ({ id: r.id, name: r.name, hex: r.hex }))} />
          )}
        </div>
      )

    case 'flowers': {
      const bouquets = ['flowers-roses', 'flowers-money', 'flowers-garden', 'flowers-mix']
      const chosen = bouquets.find((b) => has(config, b)) ?? 'none'
      return (
        <div className="flex flex-col gap-6">
          <fieldset>
            <legend className="field-label">Main arrangement</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[{ id: 'none', name: 'No arrangement' }, ...bouquets.map((b) => ({ id: b, name: INVENTORY_BY_ID[b].name }))].map((o) => (
                <label key={o.id} id={o.id !== 'none' ? `item-${o.id}` : undefined}
                  className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-md border px-4 py-2 text-sm ${chosen === o.id ? 'border-ink-900 bg-white font-semibold' : 'border-line bg-white/70'} ${ctx.highlight === o.id ? 'ring-2 ring-ember-600' : ''}`}>
                  <input type="radio" className="sr-only" name="bouquet" checked={chosen === o.id}
                    onChange={() => (o.id === 'none' ? bouquets.forEach((b) => ctx.setQty(b, 0)) : ctx.setQty(o.id, 1))} />
                  {o.name}
                  {o.id !== 'none' && <Tag kind="confirmed" />}
                </label>
              ))}
            </div>
          </fieldset>
          {chosen !== 'none' && (
            <Segmented legend="Flowers" value={config.flowerType} onChange={(v) => ctx.patch({ flowerType: v })}
              options={[{ id: 'artificial', name: 'Artificial', hint: 'Keeps all day' }, { id: 'real', name: 'Real', hint: 'Seasonal, priced on request' }]} />
          )}
          <Items ctx={ctx} ids={['extra-vases', 'petals', 'garland', 'dried-flowers', 'letter-board']} render={{
            garland: <Swatches legend="Garland flowers" value={config.colours.garland} onChange={(v) => ctx.setColours({ garland: v as never })} options={[]}
              extra={Object.values(GARLANDS).map((g) => ({ id: g.id, name: g.name, hex: g.flower }))} />,
            'letter-board': (
              <div>
                <label htmlFor="msg" className="field-label">Your message</label>
                <input id="msg" className="field uppercase" maxLength={MESSAGE_MAX} value={config.message} onChange={(e) => ctx.patch({ message: e.target.value })} />
                <p className="t-small mt-1 text-ink-500">{config.message.length}/{MESSAGE_MAX} characters. Shown on the board in the scene.</p>
              </div>
            ),
          }} />
        </div>
      )
    }

    case 'balloons':
      return (
        <div className="flex flex-col gap-5">
          <Items ctx={ctx} ids={['balloons', 'fairy-lights', 'light-letters']} render={{
            balloons: (
              <div className="flex flex-col gap-6">
                <Swatches legend="Main colour" value={config.colours.balloonA} onChange={(v) => ctx.setColours({ balloonA: v as ColourId })} options={swatchesFor(BALLOON_CONFIRMED)} extra={swatchesFor(BALLOON_OBSERVED)} />
                <Swatches legend="Second colour (optional)" allowNone="Single colour" value={config.colours.balloonB} onChange={(v) => ctx.setColours({ balloonB: v as ColourId | null })} options={swatchesFor(BALLOON_CONFIRMED)} extra={swatchesFor(BALLOON_OBSERVED)} />
                <fieldset>
                  <legend className="field-label">Where should they go?</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {BALLOON_PLACEMENTS.map((p) => {
                      const on = config.balloonPlacements.includes(p.id)
                      return (
                        <label key={p.id} className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[48px] cursor-pointer items-start gap-3 rounded-md border px-3 py-2.5 text-sm ${on ? 'border-ink-900 bg-white' : 'border-line bg-white/70'}`}>
                          <input type="checkbox" className="mt-0.5 h-5 w-5 accent-ember-600" checked={on}
                            onChange={() => ctx.patch({ balloonPlacements: on ? config.balloonPlacements.filter((x) => x !== p.id) : [...config.balloonPlacements, p.id] })} />
                          <span><span className="font-semibold text-ink-900">{p.name}</span><br /><span className="text-ink-500">{p.hint}</span></span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
              </div>
            ),
            'light-letters': (
              <div>
                <label htmlFor="ll" className="field-label">Letters</label>
                <input id="ll" className="field uppercase" maxLength={LIGHT_LETTERS_MAX} value={config.lightLettersText} onChange={(e) => ctx.patch({ lightLettersText: e.target.value.toUpperCase() })} />
                <p className="t-small mt-1 text-ink-500">Up to {LIGHT_LETTERS_MAX} letters. Availability of each letter to be confirmed.</p>
              </div>
            ),
          }} />
        </div>
      )

    case 'comfort':
      return (
        <div className="flex flex-col gap-5">
          <Items ctx={ctx} ids={['lamps', 'lanterns', 'blankets', 'outdoor-cushions', 'basket', 'serving-tray']} render={{
            blankets: <Swatches legend="Blanket colour" value={config.colours.blanket} onChange={(v) => ctx.setColours({ blanket: v as ColourId })} options={swatchesFor(TEXTILE_CONFIRMED)} extra={swatchesFor(['mustard', 'pink', 'orange', 'grey'])} />,
          }} />
          <div className="rounded-md border border-ember-600/30 bg-ember-100/50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-ember-700"><IconAlert size={18} /> Outdoor cooking safety</p>
            <p className="t-small mt-1 text-ink-700">The gas cooker and braai are always set up in a separate zone, at least 3 m from the tent and 1.5 m from rugs and seating. They are never placed inside or beside the tent.</p>
          </div>
          <Items ctx={ctx} ids={['gas-cooker', 'braai']} />
        </div>
      )

    case 'entertainment':
      return <Items ctx={ctx} ids={['projector', 'board-games', 'speaker']} />

    case 'food':
      return (
        <div className="flex flex-col gap-5">
          <Items ctx={ctx} ids={['popcorn', 'cupcakes', 'snacks', 'marshmallows', 'wine', 'birthday-cake']} render={{
            'birthday-cake': (
              <div className="flex flex-col gap-3">
                <p className="t-small text-ink-700">Cakes are made to order. Size, flavour, design and price are agreed with you directly.</p>
                <a href={whatsappLink(CAKE_ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex w-fit items-center gap-2 rounded-full border border-ink-900/25 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:border-ink-900">
                  <IconWhatsApp size={18} /> Ask about a cake on WhatsApp
                </a>
              </div>
            ),
          }} />
        </div>
      )

    case 'extras':
      return <Items ctx={ctx} ids={itemsForStep('extras').map((i) => i.id)} />

    default:
      return null
  }
}

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md bg-canvas-100 p-4 text-sm text-ink-700">{children}</p>
}
