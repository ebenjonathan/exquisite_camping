import GalleryGrid from '@/components/GalleryGrid'
import { CtaBand, PageHeader } from '@/components/ui/bits'
import { BUSINESS } from '@/constants'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/gallery', 'Gallery of Real Glamping Setups', 'Photos of real Exquisite Camping glamping, birthday, proposal, romantic and group setups in and around Harare.', 'ec-proposal')

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Gallery', href: '/gallery' }]}
        eyebrow="Gallery"
        title="Real setups, real moments"
        lead={<>Every photo here is an Exquisite Camping setup. For our latest work, follow us on <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="link">Instagram</a> and <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="link">Facebook</a>.</>}
      />
      <section className="shell pb-20"><GalleryGrid /></section>
      <CtaBand title="Seen a setup you love?" text="Send us the photo on WhatsApp, or recreate it in our 3D builder and make it your own." />
    </>
  )
}
