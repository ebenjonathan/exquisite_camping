import { FAQS } from '@/constants'
import { JsonLd } from './ui/bits'
import { IconPlus } from './ui/Icons'

export default function Faq({ limit, structuredData = false }: { limit?: number; structuredData?: boolean }) {
  const list = limit ? FAQS.slice(0, limit) : FAQS
  return (
    <div>
      <div className="border-t border-line">
        {list.map((f) => (
          <details key={f.question} className="group border-b border-line">
            <summary className="focus-ring flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <span className="t-h4 font-medium">{f.question}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-900/20 text-ink-900 transition-transform duration-200 ease-out group-open:rotate-45" aria-hidden="true">
                <IconPlus size={18} />
              </span>
            </summary>
            <p className="t-body max-w-prose pb-6 pr-12 text-ink-700">{f.answer}</p>
          </details>
        ))}
      </div>
      {structuredData && (
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
        }} />
      )}
    </div>
  )
}
