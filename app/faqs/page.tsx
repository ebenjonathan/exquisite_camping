import Link from 'next/link'
import Faq from '@/components/Faq'
import { CtaBand, PageHeader } from '@/components/ui/bits'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/faqs', 'Glamping FAQs', 'Answers about booking times, deposits, cancellations, weather, venue fees, facilities and what is included in Exquisite Camping setups.', 'ec-summertime')

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'FAQs', href: '/faqs' }]}
        eyebrow="Good to know"
        title="Questions and answers"
        lead={<>Can&apos;t find what you need? Read our <Link href="/policies" className="link">booking policies</Link> or message us on WhatsApp.</>}
      />
      <section className="shell pb-20 lg:grid lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3"><Faq structuredData /></div>
      </section>
      <CtaBand />
    </>
  )
}
