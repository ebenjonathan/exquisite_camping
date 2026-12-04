import Link from 'next/link'
import Photo from '@/components/Photo'
import Reveal from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand, PageHeader } from '@/components/ui/bits'
import { IconArrowRight, IconCube } from '@/components/ui/Icons'
import { PACKAGES } from '@/constants'
import { EXPERIENCE_TYPES } from '@/data/site'
import { bookingHref } from '@/lib/blog-types'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/experiences', 'Glamping, Picnic & Celebration Experiences', 'Glamping, romantic escapes, birthdays, proposals, picnics, group setups and outdoor movie nights in Harare, prepared by Exquisite Camping.', 'ec-winter')

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Experiences', href: '/experiences' }]}
        eyebrow="Experiences"
        title="Outdoor experiences, prepared for you"
        lead="Choose the kind of day or night you want. We bring the tent, the bed, the décor and the details, and pack it all away afterwards."
      />
      <nav aria-label="Experience types" className="shell">
        <ul className="hide-scrollbar flex gap-2 overflow-x-auto border-y border-line py-3">
          {EXPERIENCE_TYPES.map((e) => (
            <li key={e.key}><a href={`#${e.key}`} className="focus-ring inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold text-ink-700 hover:bg-canvas-100 hover:text-ink-900">{e.name}</a></li>
          ))}
        </ul>
      </nav>

      <div className="shell">
        {EXPERIENCE_TYPES.map((e, i) => {
          const pkgs = PACKAGES.filter((p) => e.packageIds.includes(p.id))
          return (
            <Reveal as="section" key={e.key}>
              <article id={e.key} className={`grid gap-8 border-b border-line py-14 lg:grid-cols-12 lg:gap-14 lg:py-20 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="lg:col-span-6">
                  <div className="aspect-[4/3] overflow-hidden rounded-md bg-canvas-200">
                    <Photo photo={e.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="flex flex-col justify-center lg:col-span-6">
                  <p className="t-eyebrow tabular">{String(i + 1).padStart(2, '0')}</p>
                  <h2 className="t-h2 mt-3">{e.name}</h2>
                  <p className="t-lead mt-4 text-ink-900">{e.summary}</p>
                  <p className="t-body mt-4 max-w-prose text-ink-700">{e.detail}</p>
                  {pkgs.length > 0 && (
                    <ul className="mt-6 flex flex-col divide-y divide-line border-y border-line">
                      {pkgs.map((p) => (
                        <li key={p.id} className="flex items-baseline justify-between gap-4 py-3">
                          <Link href={`/packages#${p.id}`} className="focus-ring rounded-sm font-semibold text-ink-900 hover:text-ember-600">{p.name}</Link>
                          <span className="tabular text-ink-700">{p.price}{p.priceNote ? ` ${p.priceNote}` : ''}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink href={bookingHref({ package: pkgs[0]?.id, occasion: e.occasion })} variant="dark">Enquire <IconArrowRight size={18} /></ButtonLink>
                    {e.presetId && <ButtonLink href={`/build-your-experience?preset=${e.presetId}`} variant="outline"><IconCube size={18} /> Design it in 3D</ButtonLink>}
                    <ButtonLink href={`/gallery?category=${e.gallery}`} variant="ghost">See photos</ButtonLink>
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
      <CtaBand />
    </>
  )
}
