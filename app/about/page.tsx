import Photo from '@/components/Photo'
import { CtaBand, PageHeader, SectionHeading } from '@/components/ui/bits'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/about', 'About Exquisite Camping', 'Exquisite Camping ZW is a Harare-based glamping and outdoor experiences service. We set up styled tents, picnics and occasions so you can relax.', 'ec-details')

// Copy from content/exquisite-camping-website-content.md, sections 1, 9 and 10.
const VALUES = [
  { title: 'Arrive to a ready-made experience', text: 'The setup is prepared before you arrive: tent, bedding, lighting, furniture and the finishing touches.' },
  { title: 'Comfort outdoors', text: 'Proper beds, cosy bedding, lamps and lounge furniture make glamping far more comfortable than traditional camping.' },
  { title: 'An experience for every occasion', text: 'Romantic escapes, family outings, birthdays, proposals and group gatherings.' },
  { title: 'Flexible locations', text: 'Partner venues around Harare, and selected locations of your choice.' },
  { title: 'Thoughtful details', text: 'Styled décor and finishing touches help make each experience memorable.' },
  { title: 'Less planning, more enjoying', text: 'We handle the setup and the breakdown, so you can focus on the people around you.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'About Us', href: '/about' }]}
        eyebrow="About us"
        title="The best moments happen when you slow down"
      />
      <section className="shell grid gap-10 pb-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="aspect-[3/4] overflow-hidden rounded-md bg-canvas-200">
            <Photo photo="ec-details" sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="prose-ec">
            <p className="t-lead text-ink-900">At Exquisite Camping, we believe the best moments happen when you take time to slow down, step outside and enjoy the people around you.</p>
            <p>We create thoughtfully styled outdoor experiences that bring together the beauty of nature and the comfort of a well-prepared setting. From romantic glamping escapes and relaxed picnics to birthdays, proposals and group experiences, we take care of the setup so you can focus on making memories.</p>
            <p>Whether you choose one of our partner venues or have another location in mind, we&apos;re here to help you create an experience worth remembering.</p>
            <h2>What we set out to do</h2>
            <p>Make outdoor experiences more comfortable, accessible and memorable through thoughtfully prepared glamping setups, picnics and customised occasions.</p>
          </div>
        </div>
      </section>
      <section className="bg-canvas-100">
        <div className="shell section-y">
          <SectionHeading eyebrow="Why guests choose us" title="What you can expect" />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <li key={v.title} className="border-t border-ink-900/15 pt-6">
                <span className="font-display text-3xl text-ember-600 tabular">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h4 mt-3">{v.title}</h3>
                <p className="t-body mt-2 text-ink-700">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
