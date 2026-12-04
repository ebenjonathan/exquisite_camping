import Link from 'next/link'
import { BUSINESS, FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from '@/constants'
import Logo from './Logo'
import { IconFacebook, IconInstagram } from './ui/Icons'

export default function Footer() {
  return (
    <footer className="bg-bush-900 text-canvas-100">
      <div className="shell grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="focus-ring inline-block rounded-sm" aria-label="Exquisite Camping ZW, home">
            <Logo variant="stacked" onDark width={190} />
          </Link>
          <p className="t-small mt-6 max-w-xs text-canvas-100/75">
            Styled glamping, picnics and outdoor occasions in {BUSINESS.location}. We set up, you relax.
          </p>
          <ul className="mt-6 flex gap-2">
            {SOCIALS.links.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${BUSINESS.name} on ${s.label}`}
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-canvas-100/20 text-canvas-100 transition-colors hover:border-canvas-100/60">
                  {s.label === 'Instagram' ? <IconInstagram /> : <IconFacebook />}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {FOOTER_LINKS.map((col) => (
          <div key={col.title} className="lg:col-span-2">
            <h2 className="t-eyebrow text-canvas-300">{col.title}</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="focus-ring rounded-sm text-[15px] text-canvas-100/80 transition-colors hover:text-canvas-50">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-span-4">
          <h2 className="t-eyebrow text-canvas-300">{FOOTER_CONTACT_INFO.title}</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {FOOTER_CONTACT_INFO.links.map((l) => (
              <li key={l.label} className="flex gap-3 text-[15px]">
                <span className="w-20 shrink-0 text-canvas-100/60">{l.label}</span>
                {l.href ? (
                  <a href={l.href} className="focus-ring rounded-sm text-canvas-50 hover:underline" {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.value}</a>
                ) : (
                  <span className="text-canvas-50">{l.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-canvas-100/10">
        <div className="shell flex flex-col gap-2 py-6 text-sm text-canvas-100/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}</p>
          <p>{BUSINESS.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
