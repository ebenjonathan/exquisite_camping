import Link from 'next/link'
import Photo from '@/components/Photo'
import { CtaBand, PageHeader } from '@/components/ui/bits'
import { IconPin } from '@/components/ui/Icons'
import { LOCATIONS, VENUE_ACTIVITIES, VENUE_FEES } from '@/constants'
import { bookingHref } from '@/lib/blog-types'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/locations', 'Glamping Locations Around Harare', 'Glamping at Haka Game Park in Msasa, Wingate Powerboat Club at Lake Chivero, Waters Edge Resort in Mazowe, or a location of your choice.', 'ec-lakeside')

const GUIDES: Record<string, { href: string; label: string }> = {
  haka: { href: '/blog/haka-game-park-guide', label: 'Read our Haka Game Park guide' },
  wingate: { href: '/blog/lake-chivero-wingate-powerboat-club', label: 'Read our Lake Chivero guide' },
}

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Locations', href: '/locations' }]}
        eyebrow="Locations"
        title="Where we set up"
        lead="Partner venues within easy reach of Harare, or a place that means something to you. Venue fees and activities are paid to the venue."
      />
      <section className="shell grid gap-10 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="sticky top-[calc(var(--header-h)+24px)] aspect-[4/5] overflow-hidden rounded-md bg-canvas-200">
            <Photo photo="ec-lakeside" sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <p className="t-small mt-3 text-ink-500">An Exquisite Camping setup beside the water. Photo locations are not labelled until confirmed.</p>
        </div>
        <ol className="flex flex-col lg:col-span-7">
          {LOCATIONS.map((l, i) => {
            const fees = VENUE_FEES.find((v) => v.venue === l.name)?.fees ?? []
            const acts = VENUE_ACTIVITIES.filter((a) => a.venue === l.name)
            return (
              <li key={l.key} id={l.key} className="border-t border-line py-10 first:border-t-0 first:pt-0">
                <p className="t-small flex items-center gap-1.5 text-earth-600"><IconPin size={16} /> {l.area}</p>
                <h2 className="t-h2 mt-2"><span className="mr-3 text-ember-600 tabular">{String(i + 1).padStart(2, '0')}</span>{l.name}</h2>
                <p className="t-body mt-4 max-w-prose text-ink-700">{l.description}</p>
                {(fees.length > 0 || acts.length > 0) && (
                  <dl className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {fees.map((f) => (
                      <div key={f.name} className="flex justify-between gap-4 border-b border-line py-2 text-[15px]"><dt className="text-ink-700">{f.name}</dt><dd className="tabular font-semibold text-ink-900">{f.price}</dd></div>
                    ))}
                    {acts.map((a) => (
                      <div key={a.name} className="flex justify-between gap-4 border-b border-line py-2 text-[15px]"><dt className="text-ink-700">{a.name}</dt><dd className="tabular font-semibold text-ink-900">{a.price}</dd></div>
                    ))}
                  </dl>
                )}
                {(fees.length > 0 || acts.length > 0) && <p className="t-small mt-3 text-ink-500">Indicative venue charges, set by the venue and subject to change. Not included in our package prices.</p>}
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href={bookingHref()} className="link">Enquire about {l.key === 'custom' ? 'a custom location' : l.name}</Link>
                  {GUIDES[l.key] && <Link href={GUIDES[l.key].href} className="link">{GUIDES[l.key].label}</Link>}
                </div>
              </li>
            )
          })}
        </ol>
      </section>
      <CtaBand />
    </>
  )
}
