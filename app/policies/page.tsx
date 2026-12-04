import Policies from '@/components/Policies'
import { CtaBand, PageHeader } from '@/components/ui/bits'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/policies', 'Booking Policies: Deposits, Cancellations & Weather', 'Exquisite Camping booking times, the 50% deposit, cancellation terms for standard, proposal and birthday bookings, and the rainy-season weather policy.', 'ec-night')

export default function PoliciesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Policies', href: '/policies' }]}
        eyebrow="Before you book"
        title="Booking policies"
        lead="Booking times, deposits, cancellations and what happens if the weather turns. These terms apply to every booking."
      >
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {[['times', 'Times'], ['deposit', 'Deposit'], ['cancellations', 'Cancellations'], ['weather', 'Weather'], ['venue-fees', 'Venue fees'], ['support', 'Support']].map(([id, l]) => (
              <li key={id}><a href={`#${id}`} className="focus-ring inline-flex min-h-[40px] items-center rounded-full border border-line px-4 text-sm font-semibold text-ink-700 hover:border-ink-900/50">{l}</a></li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <section className="shell pb-20"><Policies /></section>
      <CtaBand />
    </>
  )
}
