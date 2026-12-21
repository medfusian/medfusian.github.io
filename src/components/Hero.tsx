import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { CONTACTS } from '../config/contacts'
import { TelegramIcon } from './ui/BrandIcons'

const FACTS = [
  'Рабочий прототип от 3 дней',
  'Поэтапная оплата',
  'Полный стек: Python, Docker, n8n, LLM',
] as const

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduceMotion = useReducedMotion()
  const initial = reduceMotion ? false : { opacity: 0, y: 18 }

  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-28">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(99, 102, 241, 0.16), rgba(16, 185, 129, 0.06), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            ИИ-агенты / SaaS / Автоматизация под ключ
          </span>
        </motion.div>

        <motion.h1
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease }}
          className="mx-auto mt-6 max-w-3xl text-[30px] font-semibold leading-[1.1] tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.06] lg:text-[56px]"
        >
          Собираю ИИ-системы и ботов, которые продают и убирают рутину{' '}
          <span className="text-emerald-400">24/7</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          От умных менеджеров в WhatsApp и Telegram на базе n8n и LLM до отказоустойчивых SaaS-ботов,
          парсеров, медиа-конвейеров и систем аналитики.
        </motion.p>

        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease }}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
        >
          <a
            href={CONTACTS.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-zinc-50 px-6 text-sm font-medium text-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_rgba(0,0,0,0.5)] transition-all hover:bg-white"
          >
            <TelegramIcon className="h-4 w-4" />
            <span>{CONTACTS.telegram.label}</span>
          </a>
          <a
            href="#cases"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <span>Посмотреть кейсы</span>
            <ArrowRight className="h-4 w-4 text-muted" />
          </a>
        </motion.div>

        <motion.ul
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease }}
          className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400 sm:text-sm"
        >
          {FACTS.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>{fact}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
