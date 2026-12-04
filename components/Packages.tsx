import Link from 'next/link'
import { PACKAGES, Package, packageEnquiryMessage, whatsappLink } from '@/constants'
import { bookingHref } from '@/lib/blog-types'
import Photo from './Photo'
import Reveal from './ui/Reveal'
import { ButtonLink } from './ui/Button'
import { IconArrowRight, IconCheck, IconWhatsApp } from './ui/Icons'

export default function Packages({ ids, compact = false }: { ids?: string[]; compact?: boolean }) {
  const list = ids ? PACKAGES.filter((p) => ids.includes(p.id)) : PACKAGES
  return (
    <ol className="flex flex-col divide-y divide-line border-y border-line">
      {list.map((pkg, i) => (
        <Reveal as="li" key={pkg.id} delay={Math.min(i, 3) * 40}>
          <PackageRow pkg={pkg} index={i} compact={compact} />
        </Reveal>
      ))}
    </ol>
  )
}

function PackageRow({ pkg, index, compact }: { pkg: Package; index: number; compact: boolean }) {
  return (
    <article id={pkg.id} className="grid gap-6 py-10 md:grid-cols-12 md:gap-10 lg:py-14">
      <div className="md:col-span-4 lg:col-span-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-canvas-200">
          <Photo photo={pkg.image} alt={pkg.imageAlt} sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="flex flex-col md:col-span-8 lg:col-span-9 lg:flex-row lg:gap-12">
        <div className="flex-1">
          <p className="t-eyebrow tabular">{String(index + 1).padStart(2, '0')} · {pkg.audience}</p>
          <h3 className="t-h2 mt-3">{pkg.name}</h3>
          <p className="t-body mt-4 max-w-prose text-ink-700">{pkg.description}</p>
          {pkg.inclusions && !compact && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-ink-900">{pkg.inclusionsLabel}</p>
              <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[15px] text-ink-700">
                    <IconCheck size={18} className="mt-0.5 shrink-0 text-bush-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {pkg.note && <p className="t-small mt-5 text-ink-500">{pkg.note}</p>}
        </div>
        <div className="mt-6 flex flex-col gap-3 lg:mt-0 lg:w-60 lg:items-stretch">
          <p className="font-display text-5xl leading-none text-ink-900 tabular">
            {pkg.price}
            {pkg.priceNote && <span className="ml-2 font-sans text-base text-ink-500">{pkg.priceNote}</span>}
          </p>
          <p className="t-small text-ink-500">Exquisite Camping setup only. Venue fees are separate.</p>
          <div className="mt-2 flex flex-col gap-2">
            <ButtonLink href={bookingHref({ package: pkg.id })} variant={pkg.featured ? 'primary' : 'dark'}>
              Book this package <IconArrowRight size={18} />
            </ButtonLink>
            <a href={whatsappLink(packageEnquiryMessage(pkg.name))} target="_blank" rel="noopener noreferrer"
              className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-ink-900 hover:bg-ink-900/5">
              <IconWhatsApp size={18} /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export function PackageTeaser() {
  const picks = PACKAGES.filter((p) => ['basic-glamping', 'birthday-setup', 'proposal-setup', 'group-setup'].includes(p.id))
  return (
    <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {picks.map((p) => (
        <li key={p.id} className="bg-canvas-50">
          <Link href={`/packages#${p.id}`} className="focus-ring group flex h-full flex-col p-6 transition-colors hover:bg-white">
            <span className="t-eyebrow">{p.audience.split('·')[0]}</span>
            <span className="t-h3 mt-3">{p.name}</span>
            <span className="mt-auto pt-8 font-display text-4xl text-ink-900 tabular">
              {p.price}<span className="ml-1.5 font-sans text-sm text-ink-500">{p.priceNote}</span>
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ember-600">
              See what&apos;s included <IconArrowRight size={16} className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
