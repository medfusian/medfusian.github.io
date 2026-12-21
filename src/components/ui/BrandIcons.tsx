import { MessageCircle, Phone } from 'lucide-react'
import { cn } from '../../lib/utils'

type IconProps = { className?: string }

/** Бумажный самолетик для кнопок Telegram */
export function TelegramIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.5 3.5 2.8 10.4c-.7.3-.7 1.2 0 1.5l4.7 1.7 1.8 5.4c.2.7 1.1.8 1.5.2l2.6-3.5 4.7 3.5c.6.4 1.4.1 1.6-.6l3.3-13.7c.2-.8-.6-1.5-1.5-1.4Z" />
      <path d="M7.5 13.6 20.5 4" />
    </svg>
  )
}

/** Облачко с трубкой для кнопок WhatsApp */
export function WhatsAppIcon({ className }: IconProps) {
  return (
    <span className={cn('relative inline-flex items-center justify-center', className)} aria-hidden="true">
      <MessageCircle className="h-full w-full" strokeWidth={1.7} />
      <Phone className="absolute h-[46%] w-[46%] translate-y-[2%]" strokeWidth={2.2} />
    </span>
  )
}
