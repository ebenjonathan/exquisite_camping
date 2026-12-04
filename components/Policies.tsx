import Link from 'next/link'
import {
  BOOKING_TIMES, CANCELLATION_POLICY, DEPOSIT_POLICY, GROUND_SUPPORT, SUPPORT_MESSAGE, WEATHER_POLICY, whatsappLink,
} from '@/constants'
import { ButtonLink } from './ui/Button'
import { IconWhatsApp } from './ui/Icons'

// Booking policies, rendered from the single source of truth in constants/index.ts.
const Block = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10">
    <h2 className="t-h3 md:col-span-4">{title}</h2>
    <div className="flex flex-col gap-4 md:col-span-8">{children}</div>
  </section>
)

const List = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-2.5">
    {items.map((i) => (
      <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-ink-700">
        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember-600" aria-hidden="true" />
        {i}
      </li>
    ))}
  </ul>
)

export default function Policies() {
  return (
    <div>
      <Block id="times" title="Booking times">
        <div className="grid gap-6 sm:grid-cols-2">
          {(['day', 'night'] as const).map((k) => {
            const t = BOOKING_TIMES[k]
            return (
              <div key={k} className={`rounded-md p-6 ${k === 'night' ? 'bg-bush-800 text-canvas-100' : 'bg-canvas-100'}`}>
                <p className={`t-eyebrow ${k === 'night' ? 'text-canvas-300' : ''}`}>{t.label}</p>
                <p className={`mt-2 font-display text-3xl ${k === 'night' ? 'text-canvas-50' : 'text-ink-900'}`}>{t.hours}</p>
                <ul className={`mt-4 flex flex-col gap-1.5 text-[15px] ${k === 'night' ? 'text-canvas-100/85' : 'text-ink-700'}`}>
                  <li>{t.ready}</li><li>{t.leave}</li><li>{t.extra}</li>
                </ul>
              </div>
            )
          })}
        </div>
      </Block>

      <Block id="deposit" title="Deposit">
        <List items={DEPOSIT_POLICY.points} />
      </Block>

      <Block id="cancellations" title="Cancellations">
        <div>
          <h3 className="t-h4">{CANCELLATION_POLICY.standard.title}</h3>
          <table className="mt-3 w-full text-left text-[15px]">
            <caption className="sr-only">Standard cancellation terms</caption>
            <tbody>
              {CANCELLATION_POLICY.standard.tiers.map((t) => (
                <tr key={t.when} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-normal text-ink-700">{t.when}</th>
                  <td className="py-3 text-right font-semibold text-ink-900">{t.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-md bg-ember-100/60 p-6">
          <h3 className="t-h4">{CANCELLATION_POLICY.special.title}</h3>
          <p className="t-small mb-4 mt-2 text-ink-700">{CANCELLATION_POLICY.special.intro}</p>
          <List items={CANCELLATION_POLICY.special.points} />
        </div>
      </Block>

      <Block id="weather" title="Weather & the rainy season">
        <p className="t-body text-ink-700">{WEATHER_POLICY.season}</p>
        <p className="t-body text-ink-900"><strong>Free reschedule:</strong> {WEATHER_POLICY.reschedule.replace(/^If /, 'if ')}</p>
        <div>
          <p className="mb-2 font-semibold text-ink-900">{WEATHER_POLICY.definitionIntro}</p>
          <List items={WEATHER_POLICY.definition} />
        </div>
        <p className="t-small text-ink-500">{WEATHER_POLICY.proceed} {WEATHER_POLICY.clarification}</p>
      </Block>

      <Block id="venue-fees" title="Venue fees and activities">
        <p className="t-body text-ink-700">Venue entrance fees and venue activities are set and charged by the venue, separately from Exquisite Camping prices, unless a package explicitly says otherwise. They may change. See current indicative fees on our <Link href="/packages#pricing" className="link">pricing page</Link>.</p>
      </Block>

      <Block id="support" title="Support during your booking">
        <List items={GROUND_SUPPORT.points} />
        <div><ButtonLink href={whatsappLink(SUPPORT_MESSAGE)} variant="dark"><IconWhatsApp size={18} /> Contact support on WhatsApp</ButtonLink></div>
      </Block>
    </div>
  )
}
