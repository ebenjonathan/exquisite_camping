import Link from 'next/link'
import Packages from '@/components/Packages'
import Pricing from '@/components/Pricing'
import { CtaBand, JsonLd, PageHeader, SectionHeading } from '@/components/ui/bits'
import { ButtonLink } from '@/components/ui/Button'
import { IconCube } from '@/components/ui/Icons'
import { BUSINESS, PACKAGES } from '@/constants'
import { absoluteUrl } from '@/lib/site'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/packages', 'Glamping Packages & Prices', 'Glamping from $50 per tent, picnics from $60, birthday setups $100 and proposals $120. See what each Exquisite Camping package includes and how venue fees work.', 'ec-blue')

export default function PackagesPage() {
  const offers = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${BUSINESS.name} packages`,
    url: absoluteUrl('/packages'),
    itemListElement: PACKAGES.filter((p) => p.price.startsWith('$')).map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.description,
      price: p.price.replace('$', ''),
      priceCurrency: 'USD',
      url: absoluteUrl(`/packages#${p.id}`),
    })),
  }
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Packages & Pricing', href: '/packages' }]}
        eyebrow="Packages & pricing"
        title="Choose your package"
        lead="Every package is set up and packed away by our team. Prices are in USD and cover the Exquisite Camping setup only. A 50% deposit secures your date."
      />
      <section className="shell pb-20">
        <Packages />
        <div className="mt-12 flex flex-col items-start gap-4 rounded-md bg-canvas-100 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="t-h3">Want something different?</h2>
            <p className="t-body mt-1 text-ink-700">Design your own setup in 3D and we&apos;ll send you a custom quotation.</p>
          </div>
          <ButtonLink href="/build-your-experience" variant="dark"><IconCube size={18} /> Build your own</ButtonLink>
        </div>
      </section>

      <section id="pricing" className="bg-canvas-100">
        <div className="shell section-y">
          <SectionHeading eyebrow="Know what you pay for" title="How your total is made up"
            lead={<>Your total depends on your package, any extras and the venue. Exquisite Camping charges are separate from venue entrance fees and activities, which the venue sets. We confirm your final price before your booking is confirmed. See our <Link href="/policies" className="link">booking policies</Link>.</>} />
          <div className="mt-12"><Pricing /></div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={offers} />
    </>
  )
}
