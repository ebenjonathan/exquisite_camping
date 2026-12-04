import Link from 'next/link'
import React from 'react'
import Photo from '../Photo'
import { PHOTOS, PhotoKey } from '@/lib/photos'

// Renders the small Markdown subset used by blog articles (see lib/blog.ts).
// Content is trusted (authored in this repo) and rendered as React elements,
// never via dangerouslySetInnerHTML.

const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
  const nodes: React.ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let match: RegExpExecArray | null
  let i = 0
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `${keyPrefix}-${i++}`
    if (match[1]) {
      nodes.push(<strong key={key} className="font-semibold text-gray-90">{match[1]}</strong>)
    } else {
      const href = match[3]
      const internal = href.startsWith('/')
      nodes.push(
        internal ? (
          <Link key={key} href={href} className="font-semibold text-green-50 underline underline-offset-4 hover:text-green-90">
            {renderInline(match[2], key)}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-green-50 underline underline-offset-4 hover:text-green-90">
            {renderInline(match[2], key)}
          </a>
        )
      )
    }
    last = pattern.lastIndex
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

const slugify = (text: string) =>
  text.toLowerCase().replace(/\*\*/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const ArticleBody = ({ body }: { body: string }) => {
  const blocks = body.trim().split(/\n\s*\n/)

  return (
    <div className="flex flex-col">
      {blocks.map((raw, b) => {
        const block = raw.trim()
        const key = `b${b}`
        const lines = block.split('\n').map((l) => l.trim())

        const image = block.match(/^!\[(.*)\]\(([\w-]+)\)$/)
        if (image && image[2] in PHOTOS) {
          const key = image[2] as PhotoKey
          return (
            <figure key={`b${b}`} className="mt-10">
              <Photo
                photo={key}
                sizes="(min-width: 800px) 760px, 100vw"
                className="max-h-[560px] w-full rounded-md object-cover"
              />
              {image[1] && (
                <figcaption className="regular-14 mt-3 text-gray-30">{image[1]}</figcaption>
              )}
            </figure>
          )
        }

        if (block.startsWith('## ')) {
          const text = block.slice(3)
          return (
            <h2 key={key} id={slugify(text)} className="bold-32 mt-12 scroll-mt-10 text-gray-90">
              {renderInline(text, key)}
            </h2>
          )
        }
        if (block.startsWith('### ')) {
          return (
            <h3 key={key} className="bold-20 mt-8 text-gray-90">
              {renderInline(block.slice(4), key)}
            </h3>
          )
        }
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={key} className="mt-5 flex flex-col gap-3">
              {lines.map((l, i) => (
                <li key={i} className="regular-18 flex items-start gap-3 text-gray-50">
                  <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-green-50" aria-hidden="true" />
                  <span>{renderInline(l.slice(2), `${key}-${i}`)}</span>
                </li>
              ))}
            </ul>
          )
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={key} className="mt-5 flex flex-col gap-3">
              {lines.map((l, i) => (
                <li key={i} className="regular-18 flex items-start gap-3 text-gray-50">
                  <span className="bold-16 flexCenter mt-0.5 h-7 w-7 shrink-0 rounded-full bg-green-50 text-white">{i + 1}</span>
                  <span>{renderInline(l.replace(/^\d+\.\s/, ''), `${key}-${i}`)}</span>
                </li>
              ))}
            </ol>
          )
        }
        if (block.startsWith('> ')) {
          return (
            <aside key={key} className="regular-18 mt-8 rounded-md bg-green-50/10 p-6 text-gray-90 lg:p-8">
              {renderInline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '), key)}
            </aside>
          )
        }
        return (
          <p key={key} className="regular-18 mt-5 leading-[170%] text-gray-50">
            {renderInline(lines.join(' '), key)}
          </p>
        )
      })}
    </div>
  )
}

export default ArticleBody
