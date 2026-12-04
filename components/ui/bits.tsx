import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Availability } from '@/data/builder/inventory'
import { AVAILABILITY_LABEL } from '@/data/builder/inventory'
import { absoluteUrl } from '@/lib/site'
import { GENERAL_ENQUIRY_MESSAGE, whatsappLink } from '@/constants'
import { ButtonLink } from './Button'
import { IconArrowRight, IconWhatsApp } from './Icons'

export function SectionHeading({ eyebrow, title, lead, as = 'h2', className = '', align = 'left' }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; as?: 'h1' | 'h2'; className?: string; align?: 'left' | 'center' }) {
  const H = as
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className="t-eyebrow mb-4">{eyebrow}</p>}
      <H className={as === 'h1' ? 't-h1' : 't-h2'}>{title}</H>
      {lead && <p className={`t-lead mt-5 text-ink-700 ${align === 'center' ? 'mx-auto' : ''} max-w-[38rem]`}>{lead}</p>}
    </div>
  )
}

const TAG_STYLE: Record<Availability | 'neutral' | 'price', string> = {
  confirmed: 'bg-bush-100 text-bush-800',
  observed: 'bg-canvas-200 text-earth-600',
  request: 'bg-ember-100 text-ember-700',
  neutral: 'bg-canvas-100 text-ink-700',
  price: 'bg-ink-900 text-canvas-50',
}

export function Tag({ kind = 'neutral', children }: { kind?: Availability | 'neutral' | 'price'; children?: ReactNode }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-semibold leading-5 ${TAG_STYLE[kind]}`}>
      {children ?? (kind in AVAILABILITY_LABEL ? AVAILABILITY_LABEL[kind as Availability] : null)}
    </span>
  )
}

export type Crumb = { name: string; href: string }

// Visible breadcrumb trail plus BreadcrumbList structured data.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: 'Home', href: '/' }, ...items]
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.href) })),
  }
  return (
    <nav aria-label="Breadcrumb" className="t-small text-ink-500">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-ink-300">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-ink-900">{c.name}</span>
            ) : (
              <Link href={c.href} className="focus-ring rounded-sm hover:text-ink-900">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={ld} />
    </nav>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function PageHeader({ crumbs, eyebrow, title, lead, children }: { crumbs: Crumb[]; eyebrow?: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="shell pb-12 pt-8 lg:pb-16 lg:pt-12">
      <Breadcrumbs items={crumbs} />
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {eyebrow && <p className="t-eyebrow mb-4">{eyebrow}</p>}
          <h1 className="t-h1">{title}</h1>
        </div>
        {lead && <p className="t-lead text-ink-700 lg:col-span-4">{lead}</p>}
      </div>
      {children}
    </header>
  )
}

export function CtaBand({ title = 'Ready to plan your setup?', text = 'Tell us your date and occasion. We reply on WhatsApp to confirm availability, the final price and the next steps.' }: { title?: string; text?: string }) {
  return (
    <section className="bg-bush-800 text-canvas-100">
      <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-7">
          <p className="t-eyebrow mb-4 text-canvas-300">Relax. Explore. Enjoy.</p>
          <h2 className="t-h2 text-canvas-50">{title}</h2>
          <p className="t-lead mt-5 max-w-[34rem] text-canvas-100/85">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <ButtonLink href="/book" size="lg">Book now <IconArrowRight /></ButtonLink>
          <ButtonLink href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)} variant="light" size="lg"><IconWhatsApp /> WhatsApp us</ButtonLink>
        </div>
      </div>
    </section>
  )
}
