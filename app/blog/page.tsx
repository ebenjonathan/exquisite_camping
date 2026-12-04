import type { Metadata } from 'next'
import BlogListing from '@/components/blog/BlogListing'
import { BLOG_DESCRIPTION, BLOG_TITLE, getAllPosts } from '@/lib/blog'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: `${BLOG_TITLE} | Exquisite Camping ZW` },
  description: BLOG_DESCRIPTION,
  alternates: { canonical: absoluteUrl('/blog') },
  openGraph: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: absoluteUrl('/blog'),
    type: 'website',
    siteName: 'Exquisite Camping ZW',
  },
}

export default function BlogPage() {
  return (
    <BlogListing
      eyebrow="Journal"
      title={BLOG_TITLE}
      intro="Practical guides, venue spotlights and ideas for proposals, dates and celebrations — everything you need to plan a comfortable, memorable outdoor experience in and around Harare."
      posts={getAllPosts()}
      featureFirst
    />
  )
}
