import Link from 'next/link'
import Booking from '@/components/Booking'
import { PageHeader } from '@/components/ui/bits'
import { ButtonLink } from '@/components/ui/Button'
import { IconCube } from '@/components/ui/Icons'
import { BOOKING_TIMES, BUSINESS, DEPOSIT_POLICY } from '@/constants'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/book', 'Book Your Glamping Experience', 'Send a booking enquiry on WhatsApp. Choose your package, date, day or night booking and venue, and we will confirm availability and your final price.', 'ec-night')

export default function BookPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Book Now', href: '/book' }]}
        eyebrow="Booking enquiry"
        title="Book your experience"
        lead={`Fill in your details and we'll open WhatsApp with your enquiry ready to send to ${BUSINESS.whatsappDisplay}. Sending an enquiry doesn't confirm a reservation: we reply to confirm availability, your final price and the next steps.`}
      />
      <section className="shell grid gap-12 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-8"><Booking /></div>
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-md bg-canvas-100 p-6">
            <h2 className="t-h4">How booking works</h2>
            <ol className="mt-4 flex flex-col gap-3 text-[15px] text-ink-700">
              <li><strong className="text-ink-900">1.</strong> Send your enquiry on WhatsApp.</li>
              <li><strong className="text-ink-900">2.</strong> We confirm availability and your final price.</li>
              <li><strong className="text-ink-900">3.</strong> {DEPOSIT_POLICY.summary}</li>
            </ol>
          </div>
          <div className="rounded-md border border-line p-6">
            <h2 className="t-h4">Booking times</h2>
            <dl className="mt-4 flex flex-col gap-3 text-[15px]">
              <div><dt className="font-semibold text-ink-900">{BOOKING_TIMES.day.label}</dt><dd className="text-ink-700">{BOOKING_TIMES.day.hours}</dd></div>
              <div><dt className="font-semibold text-ink-900">{BOOKING_TIMES.night.label}</dt><dd className="text-ink-700">{BOOKING_TIMES.night.hours}</dd></div>
            </dl>
            <Link href="/policies" className="link t-small mt-4 inline-block">Full booking policies</Link>
          </div>
          <div className="rounded-md bg-bush-800 p-6 text-canvas-100">
            <h2 className="t-h4 text-canvas-50">Prefer to design it?</h2>
            <p className="t-small mt-2 text-canvas-100/80">Build your setup in 3D and send the full configuration with your enquiry.</p>
            <ButtonLink href="/build-your-experience" variant="light" className="mt-4"><IconCube size={18} /> Open the builder</ButtonLink>
          </div>
        </aside>
      </section>
    </>
  )
}
