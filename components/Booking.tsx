'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import {
  BOOKING_LOCATIONS,
  BOOKING_TIMES,
  BUSINESS,
  CANCELLATION_POLICY,
  DEPOSIT_POLICY,
  EXTRAS,
  OCCASIONS,
  PACKAGES,
  SPECIAL_TERMS_PACKAGE_IDS,
  whatsappLink,
} from '@/constants'
import { Button } from './ui/Button'
import { IconWhatsApp } from './ui/Icons'

type FormState = {
  name: string
  contact: string
  date: string
  bookingType: string
  packageName: string
  guests: string
  location: string
  occasion: string
  extras: string[]
  notes: string
}

const INITIAL: FormState = {
  name: '',
  contact: '',
  date: '',
  bookingType: '',
  packageName: '',
  guests: '',
  location: '',
  occasion: '',
  extras: [],
  notes: '',
}

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export const buildBookingMessage = (f: FormState) =>
  [
    'Hello Exquisite Camping,',
    '',
    'I would like to enquire about a booking.',
    '',
    `Name: ${f.name.trim()}`,
    `Contact: ${f.contact.trim()}`,
    `Preferred date: ${formatDate(f.date)}`,
    `Booking type: ${f.bookingType}`,
    `Package: ${f.packageName}`,
    `Number of guests: ${f.guests}`,
    `Location: ${f.location || 'Not sure yet'}`,
    `Occasion: ${f.occasion || 'Not specified'}`,
    ...(f.extras.length ? [`Optional extras: ${f.extras.join(', ')}`] : []),
    `Additional requests: ${f.notes.trim() || 'None'}`,
    '',
    'Please confirm availability and the next steps. Thank you.',
  ].join('\n')

const fieldClass = 'field'
const labelClass = 'field-label'

const Booking = () => {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const [today, setToday] = useState('')

  useEffect(() => {
    const now = new Date()
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    setToday(local.toISOString().slice(0, 10))

    // Pre-fill from links such as /book?package=proposal-setup&occasion=Marriage%20proposal
    // (used by blog article CTAs). Unknown values are ignored.
    const params = new URLSearchParams(window.location.search)
    const pkg = PACKAGES.find((p) => p.id === params.get('package'))
    const occasion = OCCASIONS.find((o) => o === params.get('occasion'))
    if (pkg || occasion) {
      setForm((prev) => ({
        ...prev,
        ...(pkg ? { packageName: pkg.name } : {}),
        ...(occasion ? { occasion } : {}),
      }))
    }
  }, [])

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const toggleExtra = (name: string) =>
    setForm((prev) => ({
      ...prev,
      extras: prev.extras.includes(name)
        ? prev.extras.filter((x) => x !== name)
        : [...prev.extras, name],
    }))

  const selectedTimes =
    form.bookingType === 'Day' ? BOOKING_TIMES.day : form.bookingType === 'Night' ? BOOKING_TIMES.night : null
  const isSpecialPackage = SPECIAL_TERMS_PACKAGE_IDS.includes(
    PACKAGES.find((p) => p.name === form.packageName)?.id ?? ''
  )

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const url = whatsappLink(buildBookingMessage(form))
    setSentUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="booking">
      <div>
        <form
          onSubmit={onSubmit}
          className="grid gap-6 md:grid-cols-2"
        >
          <div>
            <label htmlFor="bk-name" className={labelClass}>Your name *</label>
            <input id="bk-name" className={fieldClass} required autoComplete="name" value={form.name} onChange={update('name')} />
          </div>
          <div>
            <label htmlFor="bk-contact" className={labelClass}>WhatsApp number *</label>
            <input
              id="bk-contact"
              type="tel"
              className={fieldClass}
              required
              autoComplete="tel"
              placeholder="+263 7..."
              pattern="[0-9+\(\)\-\s]{7,}"
              title="Please enter a valid phone number"
              value={form.contact}
              onChange={update('contact')}
            />
          </div>
          <div>
            <label htmlFor="bk-date" className={labelClass}>Preferred date *</label>
            <input id="bk-date" type="date" className={fieldClass} required min={today || undefined} value={form.date} onChange={update('date')} />
          </div>
          <fieldset>
            <legend className={labelClass}>Day or night booking *</legend>
            <div className="grid grid-cols-2 gap-3">
              {['Day', 'Night'].map((type) => (
                <label
                  key={type}
                  className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-md border px-3 py-2 text-center transition-colors ${
                    form.bookingType === type
                      ? 'border-ink-900 bg-ink-900 text-canvas-50'
                      : 'border-line bg-white text-ink-900 hover:border-ink-900/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="bookingType"
                    value={type}
                    required
                    className="sr-only"
                    checked={form.bookingType === type}
                    onChange={update('bookingType')}
                  />
                  <span className="font-semibold">{type}</span>
                  <span className="text-xs opacity-75">
                    {type === 'Day' ? '12 PM – 8 PM' : '3 PM – 10 AM next day'}
                  </span>
                </label>
              ))}
            </div>
            {selectedTimes && (
              <p className="t-small mt-3 text-ink-500" aria-live="polite">
                {selectedTimes.ready}. {selectedTimes.leave}. {selectedTimes.extra}.
              </p>
            )}
          </fieldset>
          <div>
            <label htmlFor="bk-package" className={labelClass}>Package *</label>
            <select id="bk-package" className={fieldClass} required value={form.packageName} onChange={update('packageName')}>
              <option value="" disabled>Select a package</option>
              {PACKAGES.map((pkg) => (
                <option key={pkg.id} value={pkg.name}>
                  {pkg.name} — {pkg.price}{pkg.priceNote ? ` ${pkg.priceNote}` : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="bk-guests" className={labelClass}>Number of guests *</label>
            <input id="bk-guests" type="number" min={1} max={500} inputMode="numeric" className={fieldClass} required value={form.guests} onChange={update('guests')} />
          </div>
          <div>
            <label htmlFor="bk-location" className={labelClass}>Preferred location</label>
            <select id="bk-location" className={fieldClass} value={form.location} onChange={update('location')}>
              <option value="">Select a location</option>
              {BOOKING_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="bk-occasion" className={labelClass}>Occasion</label>
            <select id="bk-occasion" className={fieldClass} value={form.occasion} onChange={update('occasion')}>
              <option value="">Select an occasion</option>
              {OCCASIONS.map((occ) => (
                <option key={occ} value={occ}>{occ}</option>
              ))}
            </select>
          </div>
          <fieldset className="md:col-span-2">
            <legend className={labelClass}>Optional extras</legend>
            <div className="flex flex-wrap gap-3">
              {EXTRAS.map((extra) => {
                const checked = form.extras.includes(extra.name)
                return (
                  <label
                    key={extra.name}
                    className={`focus-within:ring-2 focus-within:ring-ember-600 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
                      checked ? 'border-ink-900 bg-ink-900 text-canvas-50' : 'border-line bg-white text-ink-900 hover:border-ink-900/50'
                    }`}
                  >
                    <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleExtra(extra.name)} />
                    {extra.name} · {extra.price}
                  </label>
                )
              })}
            </div>
          </fieldset>
          <div className="md:col-span-2">
            <label htmlFor="bk-notes" className={labelClass}>Additional requests</label>
            <textarea
              id="bk-notes"
              rows={4}
              className={fieldClass}
              placeholder="Décor colours, surprises, dietary needs, group size and number of tents…"
              value={form.notes}
              onChange={update('notes')}
            />
          </div>

          <div className="flex flex-col gap-3 rounded-md bg-canvas-100 p-5 md:col-span-2">
            <p className="font-semibold text-ink-900">Before you send</p>
            <ul className="t-small flex flex-col gap-2 text-ink-700">
              <li>
                <strong className="text-ink-900">Deposit:</strong> {DEPOSIT_POLICY.summary}
              </li>
              {isSpecialPackage ? (
                <li>
                  <strong className="text-ink-900">{form.packageName} cancellation terms:</strong> {CANCELLATION_POLICY.special.short} These special terms replace the standard cancellation policy.
                </li>
              ) : (
                <li>
                  <strong className="text-ink-900">Cancellations:</strong> 100% of the deposit refunded 7 or more days before your booking, 50% at 3 to 6 days, and non-refundable with less than 3 days to go. A no-show means the full booking amount is payable. Proposal and birthday bookings have separate terms.
                </li>
              )}
              <li>
                <strong className="text-ink-900">Weather:</strong> a free reschedule applies if severe weather is forecast within 24 hours of your booking.
              </li>
            </ul>
            <Link href="/policies" className="link t-small w-fit">
              Read the full booking information and cancellation terms
            </Link>
          </div>

          <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
            <p className="t-small text-ink-500 md:max-w-[520px]">
              Bookings are subject to availability and confirmation by Exquisite Camping. Venue entrance fees and activities are paid separately.
            </p>
            <Button type="submit" size="lg"><IconWhatsApp /> Send enquiry on WhatsApp</Button>
          </div>

          {sentUrl && (
            <div role="status" className="rounded-md bg-bush-100 p-5 text-[15px] text-ink-900 md:col-span-2">
              <strong>Almost there — your enquiry has not been sent yet.</strong> We opened WhatsApp with your message ready; press send in WhatsApp to reach us. Your booking is confirmed only once we reply. WhatsApp didn&apos;t open?{' '}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link">
                Open it here
              </a>.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default Booking
