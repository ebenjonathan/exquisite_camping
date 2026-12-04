import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogListing from '@/components/blog/BlogListing'
import { BLOG_CATEGORIES, BLOG_TITLE, getCategory, getPostsByCategory } from '@/lib/blog'
import { absoluteUrl } from '@/lib/site'

type Props = { params: { category: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.key }))
}

export function generateMetadata({ params }: Props): Metadata {
  const category = getCategory(params.category)
  if (!category) return {}
  const title = `${category.name} | ${BLOG_TITLE}`
  return {
    title: { absolute: `${category.name} | Exquisite Camping ZW Journal` },
    description: category.description,
    alternates: { canonical: absoluteUrl(`/blog/category/${category.key}`) },
    openGraph: { title, description: category.description, url: absoluteUrl(`/blog/category/${category.key}`), type: 'website' },
  }
}

export default function CategoryPage({ params }: Props) {
  const category = getCategory(params.category)
  if (!category) notFound()

  return (
    <BlogListing
      eyebrow={BLOG_TITLE}
      crumbs={[{ name: 'Journal', href: '/blog' }, { name: category.name, href: `/blog/category/${category.key}` }]}
      title={category.name}
      intro={category.description}
      posts={getPostsByCategory(category.key)}
      active={category.key}
    />
  )
}
