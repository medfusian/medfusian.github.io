import { CONTACTS } from '../config/contacts'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/8 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            Vlad<span className="text-muted">.dev</span>
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          <span className="text-xs text-muted">
            Влад - разработчик ИИ-систем, SaaS и автоматизации
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
          <a
            href={CONTACTS.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            Telegram {CONTACTS.telegram.handle}
          </a>
          <a
            href={CONTACTS.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            WhatsApp {CONTACTS.whatsapp.phone}
          </a>
          <span>© {year} Vlad.dev</span>
        </div>
      </div>
    </footer>
  )
}
