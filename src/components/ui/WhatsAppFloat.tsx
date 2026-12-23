import { MessageCircle } from 'lucide-react'
import { company } from '@/lib/config'

const WA_NUMBER = company.phone.replace(/[^0-9]/g, '')
const WA_MESSAGE = encodeURIComponent(
  'Hi Trihub team, I visited trihub.tech and would like a live demo of Trihub ERP (College ERP / Manufacturing ERP / CRM).',
)

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for a live Trihub ERP demo"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.03] hover:bg-[#15803D] sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>WhatsApp Demo</span>
    </a>
  )
}
