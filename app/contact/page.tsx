import Photo from '@/components/Photo'
import { PageHeader } from '@/components/ui/bits'
import { ButtonLink } from '@/components/ui/Button'
import { IconFacebook, IconInstagram, IconPhone, IconWhatsApp } from '@/components/ui/Icons'
import { BOOKING_TIMES, BUSINESS, GENERAL_ENQUIRY_MESSAGE, SUPPORT_MESSAGE, whatsappLink } from '@/constants'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/contact', 'Contact Exquisite Camping', 'Contact Exquisite Camping ZW on WhatsApp or by phone on +263 77 962 9600 to enquire about glamping, picnics and occasion setups in Harare.', 'ec-birthday')

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Contact', href: '/contact' }]}
        eyebrow="Contact"
        title="Talk to us"
        lead="WhatsApp is the quickest way to reach us, for new bookings and for help during an active booking."
      />
      <section className="shell grid gap-12 pb-24 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            <div className="bg-canvas-50 p-6">
              <h2 className="t-h4 flex items-center gap-2"><IconWhatsApp className="text-bush-600" /> WhatsApp</h2>
              <p className="mt-2 font-display text-2xl text-ink-900 tabular">{BUSINESS.whatsappDisplay}</p>
              <ButtonLink href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} className="mt-5">Start a chat</ButtonLink>
            </div>
            <div className="bg-canvas-50 p-6">
              <h2 className="t-h4 flex items-center gap-2"><IconPhone className="text-bush-600" /> Call</h2>
              <p className="mt-2 font-display text-2xl text-ink-900 tabular">{BUSINESS.whatsappDisplay}</p>
              <ButtonLink href={`tel:+${BUSINESS.whatsappNumber}`} variant="outline" className="mt-5">Call us</ButtonLink>
            </div>
            <div className="bg-canvas-50 p-6">
              <h2 className="t-h4">During your booking</h2>
              <p className="t-body mt-2 text-ink-700">A team member is on call during every active booking. At Haka Game Park, contact us directly, not park staff, about your setup.</p>
              <a href={whatsappLink(SUPPORT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block">Message support</a>
            </div>
            <div className="bg-canvas-50 p-6">
              <h2 className="t-h4">Follow us</h2>
              <ul className="mt-3 flex flex-col gap-2">
                <li><a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-sm text-ink-900 hover:text-ember-600"><IconInstagram /> Instagram</a></li>
                <li><a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-sm text-ink-900 hover:text-ember-600"><IconFacebook /> Facebook</a></li>
              </ul>
            </div>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            <div><dt className="t-eyebrow">Based in</dt><dd className="mt-2 text-ink-900">{BUSINESS.location}</dd></div>
            <div><dt className="t-eyebrow">Day bookings</dt><dd className="mt-2 text-ink-900">{BOOKING_TIMES.day.hours}</dd></div>
            <div><dt className="t-eyebrow">Night bookings</dt><dd className="mt-2 text-ink-900">{BOOKING_TIMES.night.hours}</dd></div>
          </dl>
          {BUSINESS.email && <p className="t-body">Email: <a className="link" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>}
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] overflow-hidden rounded-md bg-canvas-200">
            <Photo photo="ec-birthday" sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>
    </>
  )
}
