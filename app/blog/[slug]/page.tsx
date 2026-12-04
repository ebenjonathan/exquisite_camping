import { Breadcrumbs } from '@/components/ui/bits'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArticleBody from '@/components/blog/ArticleBody'
import BlogCover from '@/components/blog/BlogCover'
import BlogCtaBlock from '@/components/blog/BlogCtaBlock'
import { PostCard, PostMeta } from '@/components/blog/PostCard'
import { BLOG_TITLE, getAllPosts, getCategory, getPost, getRelatedPosts } from '@/lib/blog'
import { BUSINESS } from '@/constants'
import { PHOTOS, photoSrc } from '@/lib/photos'
import { SITE_URL, absoluteUrl } from '@/lib/site'

type Props = { params: { slug: string } }


export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug)
  if (!post) return {}
  const url = absoluteUrl(`/blog/${post.slug}`)
  return {
    title: { absolute: `${post.seoTitle ?? post.title} | Exquisite Camping ZW` },
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.excerpt,
      url,
      type: 'article',
      siteName: BUSINESS.name,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      ...(post.image
        ? {
            images: [
              {
                url: absoluteUrl(photoSrc(post.image)),
                width: PHOTOS[post.image].width,
                height: PHOTOS[post.image].height,
                alt: post.imageAlt ?? PHOTOS[post.image].alt,
              },
            ],
          }
        : {}),
    },
  }
}

export default function ArticlePage({ params }: Props) {
  const post = getPost(params.slug)
  if (!post) notFound()
  const category = getCategory(post.category)
  const related = getRelatedPosts(post)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.keywords.join(', '),
    articleSection: category?.name,
    author: { '@type': 'Organization', name: BUSINESS.name },
    publisher: { '@type': 'Organization', name: BUSINESS.name },
    ...(post.image ? { image: `${SITE_URL}${photoSrc(post.image)}` } : {}),
  }

  return (
    <article className="flexCenter flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="padding-container max-container w-full py-10 lg:py-16">
        <Breadcrumbs items={[
          { name: 'Journal', href: '/blog' },
          ...(category ? [{ name: category.name, href: `/blog/category/${post.category}` }] : []),
          { name: post.title, href: `/blog/${post.slug}` },
        ]} />

        <header className="mx-auto mt-8 max-w-[860px]">
          <h1 className="bold-40 lg:bold-64">{post.title}</h1>
          <p className="regular-18 mt-6 text-gray-30">{post.excerpt}</p>
          <div className="mt-6">
            <PostMeta post={post} />
          </div>
        </header>

        <BlogCover
          post={post}
          large
          priority
          sizes="(min-width: 1100px) 1100px, 100vw"
          className="mx-auto mt-10 h-[260px] max-w-[1100px] rounded-md sm:h-[360px] lg:h-[480px]"
        />

        <div className="mx-auto mt-6 max-w-[760px] pb-16">
          <ArticleBody body={post.body} />
        </div>

        <div className="mx-auto max-w-[1100px]">
          <BlogCtaBlock cta={post.cta} />
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="padding-container max-container w-full pb-24 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-heading" className="bold-32 lg:bold-40">Related articles</h2>
            <Link href="/blog" className="bold-16 text-green-50 hover:underline">
              View all in the {BLOG_TITLE}
            </Link>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
