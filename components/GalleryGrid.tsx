'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Photo from './Photo'
import { BUSINESS } from '@/constants'
import { GALLERY, GALLERY_CATEGORIES, GalleryCategory } from '@/data/site'
import { IconArrowLeft, IconArrowRight, IconClose, IconInstagram } from './ui/Icons'

export default function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategory | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category')
    if (c && GALLERY_CATEGORIES.some((g) => g.key === c)) setFilter(c as GalleryCategory)
  }, [])

  const choose = (f: GalleryCategory | 'all') => {
    setFilter(f)
    const url = new URL(window.location.href)
    if (f === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', f)
    window.history.replaceState(null, '', url)
  }

  const items = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.categories.includes(filter))

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    if (open === null) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocus.current?.focus()
    }
  }, [open, step])

  return (
    <div>
      <div role="group" aria-label="Filter photos" className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {[{ key: 'all' as const, label: 'All' }, ...GALLERY_CATEGORIES].map((c) => {
          const count = c.key === 'all' ? GALLERY.length : GALLERY.filter((g) => g.categories.includes(c.key)).length
          const on = filter === c.key
          return (
            <button key={c.key} type="button" aria-pressed={on} onClick={() => choose(c.key)}
              className={`focus-ring inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-150 ${on ? 'border-ink-900 bg-ink-900 text-canvas-50' : 'border-line bg-white text-ink-700 hover:border-ink-900/50'}`}>
              {c.label}<span className={`tabular text-xs ${on ? 'text-canvas-200' : 'text-ink-300'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">{items.length} photos shown</p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-md bg-canvas-100 p-8">
          <h2 className="t-h3">No photos here yet</h2>
          <p className="t-body mt-2 max-w-prose text-ink-700">We haven&apos;t published photos of this kind of setup on the site yet. See our latest work on Instagram, or ask us on WhatsApp.</p>
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-2"><IconInstagram size={18} /> Exquisite Camping on Instagram</a>
        </div>
      ) : (
        <ul key={filter} className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <li key={g.photo} className="mb-4 break-inside-avoid" style={{ animation: `stepIn 300ms var(--ease-out) ${Math.min(i, 8) * 30}ms both` }}>
              <button type="button" onClick={(e) => { lastFocus.current = e.currentTarget; setOpen(i) }}
                className="focus-ring group block w-full overflow-hidden rounded-md bg-canvas-200 text-left" aria-label={`Open photo: ${g.caption}`}>
                <Photo photo={g.photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
              </button>
              <p className="t-small mt-2 text-ink-500">{g.caption}</p>
            </li>
          ))}
        </ul>
      )}

      {open !== null && items[open] && (
        <div role="dialog" aria-modal="true" aria-label={items[open].caption} className="fixed inset-0 z-[70] flex flex-col bg-ink-900/95 p-4 sm:p-8" onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="flex items-center justify-between text-canvas-100">
            <p className="text-sm tabular">{open + 1} / {items.length}</p>
            <button ref={closeRef} type="button" onClick={() => setOpen(null)} aria-label="Close" className="focus-ring flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"><IconClose /></button>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3" onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}>
            <Photo photo={items[open].photo} sizes="100vw" className="max-h-[78vh] w-auto max-w-full rounded-sm object-contain" />
            <figcaption className="text-center text-canvas-100">{items[open].caption}</figcaption>
          </figure>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-canvas-50 hover:bg-white/10"><IconArrowLeft /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-canvas-50 hover:bg-white/10"><IconArrowRight /></button>
          </div>
        </div>
      )}
    </div>
  )
}
