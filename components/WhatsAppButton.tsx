'use client'

import { usePathname } from 'next/navigation'
import { GENERAL_ENQUIRY_MESSAGE, whatsappLink } from '@/constants'
import { IconWhatsApp } from './ui/Icons'

// Persistent WhatsApp contact. Hidden on the builder, which has its own
// bottom bar and WhatsApp enquiry.
export default function WhatsAppButton() {
  const pathname = usePathname() || ''
  if (pathname.startsWith('/build-your-experience')) return null
  return (
    <a
      href={whatsappLink(GENERAL_ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Exquisite Camping on WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-bush-800 p-3.5 text-canvas-50 shadow-float transition-colors duration-150 hover:bg-bush-600 lg:bottom-8 lg:right-8 lg:px-5"
    >
      <IconWhatsApp size={24} />
      <span className="hidden text-[15px] font-semibold lg:inline">WhatsApp us</span>
    </a>
  )
}
