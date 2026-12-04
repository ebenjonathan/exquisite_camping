/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import Photo from '@/components/Photo'
import { PackageTeaser } from '@/components/Packages'
import Reveal from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand, SectionHeading } from '@/components/ui/bits'
import { IconArrowRight, IconCube, IconPin } from '@/components/ui/Icons'
import { BUSINESS, LOCATIONS } from '@/constants'
import { PRESETS } from '@/data/builder/presets'
import { EXPERIENCE_TYPES, GALLERY, REVIEW_SOURCE } from '@/data/site'
import { asset } from '@/lib/site'

const STEPS = [
  { title: 'Choose your experience', text: 'Pick a package, or design your own setup in 3D. Tell us your date, venue and occasion on WhatsApp.' },
  { title: 'We prepare everything', text: 'Our team pitches the tent, makes the bed, arranges the furniture and adds the finishing touches before you arrive.' },
  { title: 'You relax', text: 'Arrive to a ready-made setup. We stay on call during your booking and pack everything away afterwards.' },
]

export default function Home() {
  const featured = EXPERIENCE_TYPES.slice(0, 5)
  return (
    <>
      {/* Hero */}
      <section className="shell grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24 lg:pt-10">
        <div className="lg:col-span-5">
          <p className="t-eyebrow">Glamping & outdoor experiences · {BUSINESS.location}</p>
          <h1 className="t-display mt-5">
            Relax.<br />Explore.<br /><em className="font-display italic text-ember-600">Enjoy.</em>
          </h1>
          <p className="t-lead mt-7 max-w-[30rem] text-ink-700">
            Styled glamping tents, picnics and celebrations, set up for you at Haka Game Park, Lake Chivero or a place of your choice around Harare.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/experiences" size="lg">Explore experiences <IconArrowRight /></ButtonLink>
            <ButtonLink href="/build-your-experience" variant="outline" size="lg"><IconCube /> Build your own</ButtonLink>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
            <div><dt className="t-small text-ink-500">Setups from</dt><dd className="font-display text-xl text-ink-900 sm:text-2xl">$50</dd></div>
            <div><dt className="t-small text-ink-500">Book</dt><dd className="font-display text-xl text-ink-900 sm:text-2xl">Day or night</dd></div>
            <div><dt className="t-small text-ink-500">Enquire</dt><dd className="font-display text-xl text-ink-900 sm:text-2xl">WhatsApp</dd></div>
          </dl>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-canvas-200 sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-[1/1]">
            <Photo photo="ec-spring" priority sizes="(min-width: 1024px) 56vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 left-4 hidden w-44 overflow-hidden rounded-md border-4 border-canvas-50 bg-canvas-200 shadow-float sm:block lg:-left-10 lg:w-52">
            <Photo photo="ec-night" sizes="208px" className="aspect-[3/4] h-full w-full object-cover" alt="The same setup after dark, lit by string lights and lamps" />
          </div>
          <p className="t-small mt-3 text-ink-500 sm:pl-52 lg:pl-48">A real Exquisite Camping setup, by day and by night.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-canvas-100">
        <div className="shell section-y grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" eyebrow="How it works" title="You arrive. Everything is ready." />
          <ol className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 40}>
                <span className="font-display text-5xl text-ember-600 tabular">{i + 1}</span>
                <h3 className="t-h4 mt-4">{s.title}</h3>
                <p className="t-body mt-2 text-ink-700">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Experiences */}
      <section className="shell section-y">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Experiences" title="Something for every occasion" lead="From a quiet night under the stars to a proposal they'll never forget." />
          <Link href="/experiences" className="link shrink-0">All experiences</Link>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          {featured.map((e, i) => (
            <Reveal as="li" key={e.key} delay={i * 40} className={i === 0 ? 'md:col-span-3 md:row-span-2' : i < 3 ? 'md:col-span-3 lg:col-span-3' : 'md:col-span-3'}>
              <Link href={`/experiences#${e.key}`} className="focus-ring group relative block h-full min-h-[260px] overflow-hidden rounded-md bg-canvas-200">
                <Photo photo={e.photo} sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/80 via-ink-900/35 to-transparent p-6 pt-20">
                  <span className={`block font-display text-canvas-50 ${i === 0 ? 'text-4xl' : 'text-2xl'}`}>{e.name}</span>
                  <span className="mt-1 block max-w-sm text-[15px] text-canvas-100/90">{e.summary}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Packages */}
      <section className="shell pb-20 lg:pb-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Packages & pricing" title="Clear prices, set up for you" lead="Prices cover the Exquisite Camping setup. Venue entrance fees are paid separately to the venue." />
          <Link href="/packages" className="link shrink-0">All nine packages</Link>
        </div>
        <div className="mt-12"><PackageTeaser /></div>
      </section>

      {/* Builder preview */}
      <section className="bg-bush-900 text-canvas-100">
        <div className="shell section-y grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="t-eyebrow text-canvas-300">New · Build your own</p>
            <h2 className="t-h2 mt-4 text-canvas-50">Design your setup in 3D, then send it to us</h2>
            <p className="t-lead mt-5 text-canvas-100/85">
              Start from one of our real setups. Change the tent, beds, bedding colours, loungers, rugs, flowers, balloons and lights, and see it update as you go.
            </p>
            <ul className="mt-8 flex flex-col gap-2">
              {PRESETS.map((p) => (
                <li key={p.id}>
                  <Link href={`/build-your-experience?preset=${p.id}`} className="focus-ring group flex items-center justify-between gap-4 border-b border-canvas-100/15 py-3 text-canvas-50">
                    <span className="font-display text-xl">{p.name}</span>
                    <IconArrowRight className="text-canvas-300 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8"><ButtonLink href="/build-your-experience" size="lg"><IconCube /> Open the builder</ButtonLink></div>
          </div>
          <div className="lg:col-span-7">
            <Link href="/build-your-experience" className="focus-ring block overflow-hidden rounded-md">
              <img src={asset('/builder-preview.jpg')} width={1600} height={1000} loading="lazy" decoding="async"
                alt="A 3D render from the builder: the cream air tent with a double bed, loungers, a shag rug, floor pillows and red balloons"
                className="h-auto w-full bg-bush-800" />
            </Link>
            <p className="t-small mt-3 text-canvas-100/60">An actual render from the builder, based on the setup in our photo above.</p>
          </div>
        </div>
      </section>

      {/* Photos */}
      <section className="shell section-y">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Gallery" title="Our setups, as they really look" lead="Every photo on this site is an Exquisite Camping setup." />
          <Link href="/gallery" className="link shrink-0">View the gallery</Link>
        </div>
        <ul className="hide-scrollbar -mx-5 mt-12 flex snap-x gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {GALLERY.slice(1, 9).map((g, i) => (
            <li key={g.photo} className={`w-[70vw] shrink-0 snap-start md:w-auto ${i % 3 === 0 ? 'md:row-span-2' : ''}`}>
              <figure className="h-full">
                <div className={`overflow-hidden rounded-md bg-canvas-200 ${i % 3 === 0 ? 'aspect-[3/4] md:aspect-auto md:h-[calc(100%-2rem)]' : 'aspect-[4/3]'}`}>
                  <Photo photo={g.photo} sizes="(min-width: 768px) 25vw, 70vw" className="h-full w-full object-cover" />
                </div>
                <figcaption className="t-small mt-2 text-ink-500">{g.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Locations */}
      <section className="bg-canvas-100">
        <div className="shell section-y grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Locations" title="Where we set up" lead="Our partner venues around Harare, or a place of your choice." />
            <Link href="/locations" className="link mt-6 inline-block">Venue details and fees</Link>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {LOCATIONS.map((l) => (
              <li key={l.key} className="bg-canvas-50 p-6">
                <p className="t-small flex items-center gap-1.5 text-earth-600"><IconPin size={16} /> {l.area}</p>
                <h3 className="t-h3 mt-2">{l.name}</h3>
                <p className="t-body mt-2 text-ink-700">{l.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Review */}
      <section className="shell section-y grid gap-10 lg:grid-cols-12">
        <SectionHeading className="lg:col-span-4" eyebrow="From a guest" title="What one visitor shared" />
        <div className="lg:col-span-8">
          <p className="t-lead text-ink-900">
            A guest who stayed with us at {REVIEW_SOURCE.where} posted a public review on Instagram. In summary, they highlighted:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {REVIEW_SOURCE.points.map((p) => (
              <li key={p} className="border-l-2 border-ember-600 pl-4 text-[16px] text-ink-700">{p}</li>
            ))}
          </ul>
          <p className="t-small mt-6 text-ink-500">{REVIEW_SOURCE.caveat}</p>
          <a href={REVIEW_SOURCE.url} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">Read the original post on Instagram</a>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
