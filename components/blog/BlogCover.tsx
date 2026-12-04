import Image from 'next/image'
import { BlogPost, getCategory } from '@/lib/blog'
import Photo from '../Photo'

// Featured image for an article. Uses the article's real photo when one is set,
// otherwise a branded cover built from the site's existing pattern artwork.

const BlogCover = ({
  post,
  large = false,
  className = '',
  sizes = '(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw',
  priority = false,
}: {
  post: BlogPost
  large?: boolean
  className?: string
  sizes?: string
  priority?: boolean
}) => {
  const category = getCategory(post.category)

  if (post.image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Photo
          photo={post.image}
          alt={post.imageAlt}
          sizes={sizes}
          priority={priority}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-green-90 p-6 text-white ${
        large ? 'lg:p-12' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <span className="regular-14 uppercase tracking-[0.2em] text-white/80">{category?.name}</span>
      <div className={`w-fit rounded-full bg-green-50 ${large ? 'p-6 lg:p-8' : 'p-5'}`}>
        {category && <Image src={category.icon} alt="" width={large ? 40 : 28} height={large ? 40 : 28} />}
      </div>
      <Image
        src="/quote.svg"
        alt=""
        width={186}
        height={219}
        className="pointer-events-none absolute -bottom-6 -right-4 w-[110px] opacity-60"
      />
    </div>
  )
}

export default BlogCover
