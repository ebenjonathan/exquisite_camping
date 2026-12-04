'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { BOOKING_LOCATIONS, BUSINESS, DEPOSIT_POLICY, OCCASIONS, whatsappLink } from '@/constants'
import type { BuilderConfig } from '@/lib/builder/config'
import { EMPTY_ENQUIRY, EnquiryDetails, buildEnquiryMessage, configReference } from '@/lib/builder/summary'
import { Button } from '@/components/ui/Button'
import { IconClose, IconWhatsApp } from '@/components/ui/Icons'

const STORAGE_KEY = 'ec-builder-enquiry-v1'

export default function EnquiryDialog({ open, onClose, config, shareUrl }: { open: boolean; onClose: () => void; config: BuilderConfig; shareUrl: string }) {
  const [form, setForm] = useState<EnquiryDetails>(EMPTY_ENQUIRY)
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const [today, setToday] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const opener = useRef<Element | null>(null)

  useEffect(() => {
    const now = new Date()
    setToday(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10))
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setForm({ ...EMPTY_ENQUIRY, ...JSON.parse(saved) })
    } catch {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(form)) } catch {}
  }, [form])

  useEffect(() => {
    if (!open) return
    opener.current = document.activeElement
    setSentUrl(null)
    const first = panel.current?.querySelector<HTMLElement>('input, select, textarea, button')
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const els = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea'))
        const firstEl = els[0], last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); firstEl.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      ;(opener.current as HTMLElement | null)?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const set = (k: keyof EnquiryDetails) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    // Keep the wa.me URL a safe length: include the share link only when it is short enough.
    const withLink = buildEnquiryMessage(config, form, shareUrl)
    const message = encodeURIComponent(withLink).length < 6000 ? withLink : buildEnquiryMessage(config, form)
    const url = whatsappLink(message)
    setSentUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink-900/55 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="enq-title"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-xl bg-canvas-50 shadow-float sm:max-w-2xl sm:rounded-lg">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-canvas-50 px-5 py-4 sm:px-8">
          <div>
            <p className="t-eyebrow">Reference {configReference(config)}</p>
            <h2 id="enq-title" className="t-h3 mt-1">Create my glamping experience</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="focus-ring -mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-ink-900/5"><IconClose /></button>
        </div>

        <form onSubmit={submit} className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-8">
          <p className="t-small text-ink-700 sm:col-span-2">
            We&apos;ll open WhatsApp with your full setup ready to send to {BUSINESS.whatsappDisplay}. Sending it is an enquiry, not a booking: we reply to confirm what&apos;s available, your final price and the next steps.
          </p>
          <div>
            <label htmlFor="enq-name" className="field-label">Your name *</label>
            <input id="enq-name" className="field" required autoComplete="name" value={form.name} onChange={set('name')} />
          </div>
          <div>
            <label htmlFor="enq-wa" className="field-label">WhatsApp number *</label>
            <input id="enq-wa" className="field" type="tel" required autoComplete="tel" placeholder="+263 7…" pattern="[0-9+\(\)\-\s]{7,}" title="Please enter a valid phone number" value={form.whatsapp} onChange={set('whatsapp')} />
          </div>
          <div>
            <label htmlFor="enq-date" className="field-label">Preferred date *</label>
            <input id="enq-date" className="field" type="date" required min={today || undefined} value={form.date} onChange={set('date')} />
          </div>
          <fieldset>
            <legend className="field-label">Day or night *</legend>
            <div className="grid grid-cols-2 gap-2">
              {(['Day', 'Night'] as const).map((t) => (
                <label key={t} className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-md border text-sm ${form.bookingType === t ? 'border-ink-900 bg-ink-900 text-canvas-50' : 'border-line bg-white'}`}>
                  <input type="radio" name="bt" required className="sr-only" checked={form.bookingType === t} onChange={() => setForm((f) => ({ ...f, bookingType: t }))} />
                  <span className="font-semibold">{t}</span>
                  <span className="text-xs opacity-75">{t === 'Day' ? '12 PM – 8 PM' : '3 PM – 10 AM'}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="enq-guests" className="field-label">Guests *</label>
            <input id="enq-guests" className="field" type="number" min={1} max={50} inputMode="numeric" required value={form.guests} onChange={set('guests')} />
          </div>
          <div>
            <label htmlFor="enq-venue" className="field-label">Venue</label>
            <select id="enq-venue" className="field" value={form.venue} onChange={set('venue')}>
              <option value="">Select a venue</option>
              {BOOKING_LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="enq-occ" className="field-label">Occasion</label>
            <select id="enq-occ" className="field" value={form.occasion} onChange={set('occasion')}>
              <option value="">Select an occasion</option>
              {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="enq-notes" className="field-label">Additional notes</label>
            <textarea id="enq-notes" className="field" rows={3} placeholder="Surprises, dietary needs, timings…" value={form.notes} onChange={set('notes')} />
          </div>
          <p className="t-small rounded-md bg-canvas-100 p-3 text-ink-700 sm:col-span-2">
            <strong className="text-ink-900">Deposit:</strong> {DEPOSIT_POLICY.summary} Venue entrance fees are paid to the venue. <Link href="/policies" className="link">Booking terms</Link>
          </p>
          <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={onClose}>Keep editing</Button>
            <Button type="submit" size="lg"><IconWhatsApp /> Send on WhatsApp</Button>
          </div>
          {sentUrl && (
            <div role="status" className="rounded-md bg-bush-100 p-4 text-sm text-ink-900 sm:col-span-2">
              <strong>Almost there. Your enquiry hasn&apos;t been sent yet.</strong> We opened WhatsApp with your setup ready: press send there to reach us. Your booking is confirmed only once we reply and receive your deposit.{' '}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link">WhatsApp didn&apos;t open? Open it here</a>.
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
