import { BlogPost, CategoryKey } from '@/lib/blog'
import CategoryNav from './CategoryNav'
import { Breadcrumbs, Crumb } from '@/components/ui/bits'
import { FeaturedPostCard, PostCard } from './PostCard'

// Shared layout for the blog landing page and category pages.
const BlogListing = ({
  eyebrow,
  title,
  intro,
  posts,
  active,
  featureFirst = false,
  crumbs = [{ name: 'Journal', href: '/blog' }],
}: {
  eyebrow: string
  title: string
  intro: string
  posts: BlogPost[]
  active?: CategoryKey
  featureFirst?: boolean
  crumbs?: Crumb[]
}) => {
  const [featured, ...rest] = posts
  const grid = featureFirst ? rest : posts

  return (
    <section className="flexCenter flex-col">
      <div className="padding-container max-container w-full pb-24 pt-8 lg:pt-12">
        <Breadcrumbs items={crumbs} />
        <p className="t-eyebrow mb-4 mt-10">{eyebrow}</p>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="t-h1 lg:col-span-7">{title}</h1>
          <p className="t-lead text-ink-700 lg:col-span-5">{intro}</p>
        </div>

        <div className="mt-10">
          <CategoryNav active={active} />
        </div>

        {featureFirst && featured && (
          <div className="mt-10">
            <FeaturedPostCard post={featured} />
          </div>
        )}

        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {grid.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BlogListing
