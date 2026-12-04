import Link from 'next/link'
import { BLOG_CATEGORIES, CategoryKey, getPostsByCategory, getAllPosts } from '@/lib/blog'

// Category filter rendered as real links, so every category has its own
// crawlable, shareable URL (/blog/category/<key>) and works without JavaScript.
const CategoryNav = ({ active }: { active?: CategoryKey }) => {
  const pill = (isActive: boolean) =>
    `regular-14 md:regular-16 inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-5 py-2.5 transition-all ${
      isActive
        ? 'border-green-90 bg-green-90 text-white'
        : 'border-gray-10 bg-white text-gray-50 hover:border-green-50 hover:text-green-50'
    }`

  return (
    <nav aria-label="Blog categories" className="hide-scrollbar -mx-5 overflow-x-auto px-5 md:-mx-8 md:px-8 lg:mx-0 lg:px-0">
      <ul className="flex gap-3 py-1">
        <li>
          <Link href="/blog" className={pill(!active)} aria-current={!active ? 'page' : undefined}>
            All articles <span className="opacity-60">({getAllPosts().length})</span>
          </Link>
        </li>
        {BLOG_CATEGORIES.map((c) => (
          <li key={c.key}>
            <Link
              href={`/blog/category/${c.key}`}
              className={pill(active === c.key)}
              aria-current={active === c.key ? 'page' : undefined}
            >
              {c.name} <span className="opacity-60">({getPostsByCategory(c.key).length})</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default CategoryNav
