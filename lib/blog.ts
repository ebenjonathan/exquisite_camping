// =====================================================================
// BLOG — "Outdoor Experiences & Camping Guide"
// Articles live in /content/blog/*.ts and are registered in POSTS below.
// Article bodies use a small Markdown subset rendered by components/blog/ArticleBody.tsx:
//   ## Heading, ### Subheading, - bullet list, 1. numbered list,
//   > callout/tip, **bold**, [link text](/path), ![caption](photo-key)
// =====================================================================

import type { BlogCategory, BlogPost, CategoryKey } from './blog-types'

import whatToPack from '@/content/blog/what-to-pack-for-a-glamping-night-in-harare'
import dayVsNight from '@/content/blog/day-vs-night-booking'
import bushInComfort from '@/content/blog/enjoy-the-zimbabwean-bush-in-comfort'
import hakaGuide from '@/content/blog/haka-game-park-guide'
import chiveroWingate from '@/content/blog/lake-chivero-wingate-powerboat-club'
import proposal from '@/content/blog/plan-a-surprise-proposal-glamping'
import dateIdeas from '@/content/blog/romantic-outdoor-date-ideas-harare'
import birthdayPicnic from '@/content/blog/planning-a-birthday-picnic'
import bestTime from '@/content/blog/best-time-to-camp-in-zimbabwe'
import rainySeason from '@/content/blog/camping-in-the-rainy-season'

export * from './blog-types'

export const BLOG_TITLE = 'Outdoor Experiences & Camping Guide'
export const BLOG_DESCRIPTION =
  'Practical guides, location spotlights and occasion ideas for glamping, picnics and outdoor experiences in and around Harare, Zimbabwe.'

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    key: 'camping-guides',
    name: 'Camping Guides',
    description: 'Practical advice for a comfortable, well-prepared glamping experience.',
    icon: '/tent.svg',
  },
  {
    key: 'location-spotlights',
    name: 'Location Spotlights',
    description: 'What to expect at the venues where we set up around Harare.',
    icon: '/location.svg',
  },
  {
    key: 'occasion-inspiration',
    name: 'Occasion Inspiration',
    description: 'Ideas and planning guides for proposals, dates and celebrations outdoors.',
    icon: '/calendar.svg',
  },
  {
    key: 'seasonal',
    name: 'Seasonal Content',
    description: "Planning your outdoor experience around Zimbabwe's seasons and weather.",
    icon: '/folded-map.svg',
  },
]

const POSTS: BlogPost[] = [
  whatToPack,
  dayVsNight,
  bushInComfort,
  hakaGuide,
  chiveroWingate,
  proposal,
  dateIdeas,
  birthdayPicnic,
  bestTime,
  rainySeason,
]

// Newest first; ties keep the order above.
export const getAllPosts = (): BlogPost[] =>
  POSTS.map((post, i) => ({ post, i }))
    .sort((a, b) => b.post.publishedAt.localeCompare(a.post.publishedAt) || a.i - b.i)
    .map(({ post }) => post)

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

export const getCategory = (key: string) => BLOG_CATEGORIES.find((c) => c.key === key)

export const getPostsByCategory = (key: CategoryKey) => getAllPosts().filter((p) => p.category === key)

// Same-category articles first, then the most recent from other categories.
export const getRelatedPosts = (post: BlogPost, count = 3) => {
  const others = getAllPosts().filter((p) => p.slug !== post.slug)
  const same = others.filter((p) => p.category === post.category)
  const rest = others.filter((p) => p.category !== post.category)
  return [...same, ...rest].slice(0, count)
}

export const readingTime = (post: BlogPost) => {
  const words = post.body.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
