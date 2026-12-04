import Link from 'next/link'
import { BlogPost, formatDate, getCategory, readingTime } from '@/lib/blog'
import BlogCover from './BlogCover'

const PostMeta = ({ post, light = false }: { post: BlogPost; light?: boolean }) => (
  <p className={`regular-14 ${light ? 'text-gray-20' : 'text-gray-30'}`}>
    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
    <span aria-hidden="true"> · </span>
    {readingTime(post)} min read
  </p>
)

export const PostCard = ({ post }: { post: BlogPost }) => {
  const category = getCategory(post.category)
  return (
    <li className="group flex flex-col overflow-hidden rounded-md border bg-white transition-all hover:border-ink-900/40">
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <BlogCover post={post} className="h-[220px]" />
        <div className="flex flex-1 flex-col gap-3 p-6 lg:p-8">
          <p className="regular-14 text-green-50">{category?.name}</p>
          <h3 className="bold-20 text-gray-90 group-hover:text-green-50">{post.title}</h3>
          <p className="regular-16 text-gray-30">{post.excerpt}</p>
          <div className="mt-auto pt-3">
            <PostMeta post={post} />
          </div>
        </div>
      </Link>
    </li>
  )
}

export const FeaturedPostCard = ({ post }: { post: BlogPost }) => {
  const category = getCategory(post.category)
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-md bg-green-90 text-white lg:grid-cols-2"
    >
      <BlogCover post={post} large sizes="(min-width: 1024px) 640px, 100vw" className="min-h-[260px] lg:min-h-[420px]" />
      <div className="flex flex-col justify-center gap-5 p-8 lg:p-14">
        <p className="regular-14 uppercase tracking-[0.2em] text-green-50">Featured · {category?.name}</p>
        <h2 className="bold-32 lg:bold-40 group-hover:underline group-hover:underline-offset-8">{post.title}</h2>
        <p className="regular-16 text-gray-10">{post.excerpt}</p>
        <PostMeta post={post} light />
        <span className="bold-16 mt-2 w-fit rounded-full bg-white px-8 py-3 text-green-50">Read the guide</span>
      </div>
    </Link>
  )
}

export { PostMeta }
