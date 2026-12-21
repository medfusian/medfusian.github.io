import { CONTACTS } from '../config/contacts'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/8 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-2.5 sm:items-center">
          <span className="relative mt-[5px] flex h-2 w-2 shrink-0 sm:mt-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <p className="text-sm leading-snug text-zinc-100">
            <span className="font-semibold lowercase tracking-[-0.03em]">medfusian</span>
            <span className="text-muted"> - разработка ИИ-систем, SaaS и автоматизации</span>
          </p>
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
          <span>© {year} medfusian</span>
        </div>
      </div>
    </footer>
  )
}
