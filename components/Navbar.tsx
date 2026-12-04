'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, NAV_SECONDARY } from '@/constants'
import Logo from './Logo'
import { ButtonLink } from './ui/Button'
import { IconChevronDown, IconClose, IconMenu } from './ui/Icons'

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`)

export default function Navbar() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [more, setMore] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const moreRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMore(false)
  }, [pathname])

  useEffect(() => {
    if (!more && !open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMore(false); setOpen(false) } }
    const onClick = (e: MouseEvent) => { if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMore(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [more, open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const linkCls = (href: string) =>
    `focus-ring relative rounded-sm py-2 text-[15px] font-medium transition-colors ${isActive(pathname, href) ? 'text-ink-900 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-ember-600' : 'text-ink-700 hover:text-ink-900'}`

  return (
    <header className={`sticky top-0 z-50 h-[var(--header-h)] border-b bg-canvas-50/95 backdrop-blur-sm transition-colors duration-200 ${scrolled || open ? 'border-line' : 'border-transparent'}`}>
      <nav className="shell flex h-full items-center justify-between gap-6" aria-label="Main">
        <Link href="/" className="focus-ring shrink-0 rounded-sm" aria-label="Exquisite Camping ZW, home">
          <Logo priority width={176} />
        </Link>

        <ul className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.key}>
              <Link href={l.href} className={linkCls(l.href)} aria-current={isActive(pathname, l.href) ? 'page' : undefined}>{l.label}</Link>
            </li>
          ))}
          <li className="relative" ref={moreRef}>
            <button type="button" aria-expanded={more} aria-controls="nav-more" onClick={() => setMore((m) => !m)}
              className="focus-ring flex items-center gap-1 rounded-sm py-2 text-[15px] font-medium text-ink-700 hover:text-ink-900">
              More <IconChevronDown size={16} className={`transition-transform duration-200 ${more ? 'rotate-180' : ''}`} />
            </button>
            {more && (
              <ul id="nav-more" className="absolute right-0 top-full mt-2 w-52 rounded-md border border-line bg-canvas-50 p-2 shadow-float">
                {NAV_SECONDARY.map((l) => (
                  <li key={l.key}>
                    <Link href={l.href} className="focus-ring block rounded-sm px-3 py-2.5 text-[15px] text-ink-700 hover:bg-canvas-100 hover:text-ink-900" aria-current={isActive(pathname, l.href) ? 'page' : undefined}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <ButtonLink href="/book" className="hidden sm:inline-flex">Book now</ButtonLink>
          <button type="button" className="focus-ring -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink-900 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <IconClose size={24} /> : <IconMenu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-canvas-50 xl:hidden">
          <div className="shell flex flex-col gap-8 py-8">
            <ul className="flex flex-col">
              {[...NAV_LINKS, ...NAV_SECONDARY].map((l, i) => (
                <li key={l.key} className="border-b border-line" style={{ animation: `stepIn 240ms var(--ease-out) ${i * 25}ms both` }}>
                  <Link href={l.href} className="focus-ring flex min-h-[56px] items-center justify-between font-display text-2xl text-ink-900" aria-current={isActive(pathname, l.href) ? 'page' : undefined}>
                    {l.label}
                    {isActive(pathname, l.href) && <span className="h-2 w-2 rounded-full bg-ember-600" aria-hidden="true" />}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/book" size="lg" full>Book now</ButtonLink>
          </div>
        </div>
      )}
    </header>
  )
}
