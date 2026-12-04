import Button from '../Button'
import Logo from '../Logo'
import { BlogCta } from '@/lib/blog'
import { GENERAL_ENQUIRY_MESSAGE, whatsappLink } from '@/constants'

// End-of-article booking CTA, styled like the home page promotional banner.
const BlogCtaBlock = ({ cta }: { cta: BlogCta }) => {
  return (
    <section
      aria-label="Book your experience"
      className="relative flex flex-col gap-8 overflow-hidden rounded-md bg-green-90 px-6 py-12 text-white lg:px-14 lg:py-16"
    >
      <Logo onDark />
      <div className="flex flex-col gap-4">
        <h2 className="bold-32 lg:bold-40">{cta.heading}</h2>
        <p className="regular-16 max-w-[560px] text-gray-10">{cta.text}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button title={cta.primary.label} variant="btn_green" href={cta.primary.href} icon="/calendar.svg" />
        {cta.secondary && (
          <Button title={cta.secondary.label} variant="btn_dark_green_outline" href={cta.secondary.href} />
        )}
        <Button
          title="Enquire on WhatsApp"
          variant="btn_white"
          icon="/whatsapp-green.svg"
          href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)}
          external
        />
      </div>
      <p className="regular-14 text-gray-20">
        Bookings are subject to availability and confirmation. Venue entrance fees and activities are paid separately.
      </p>
    </section>
  )
}

export default BlogCtaBlock
