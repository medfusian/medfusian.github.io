import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { CONTACTS } from '../config/contacts'
import { copyText } from '../lib/utils'
import { TelegramIcon, WhatsAppIcon } from './ui/BrandIcons'
import { Reveal } from './ui/Reveal'
import { useToast } from './ui/Toast'

export function Contact() {
  const { show } = useToast()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  const handleCopy = async () => {
    const ok = await copyText(CONTACTS.telegram.handle)
    show(ok ? 'Скопировано' : 'Не удалось скопировать', ok ? 'ok' : 'error')
    if (!ok) return
    setCopied(true)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] px-5 py-12 text-center sm:px-10 sm:py-16">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[560px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(16, 185, 129, 0.16), rgba(99, 102, 241, 0.08), transparent)',
              }}
              aria-hidden="true"
            />

            <div className="relative">
              <p className="eyebrow text-emerald-400">Контакты</p>
              <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl">
                Есть задача по автоматизации? Напишите, обсудим этапы и сроки
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Опишите задачу в двух словах: что должно работать и где сейчас рутина. Скажу, как это
                автоматизировать и сколько займет.
              </p>

              <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
                <a
                  href={CONTACTS.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-zinc-50 px-7 text-sm font-medium text-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_rgba(0,0,0,0.5)] transition-colors hover:bg-white sm:text-base"
                >
                  <TelegramIcon className="h-5 w-5" />
                  <span>{CONTACTS.telegram.label}</span>
                </a>
                <a
                  href={CONTACTS.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-7 text-sm font-medium text-zinc-100 transition-colors hover:border-white/20 hover:bg-white/[0.06] sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>{CONTACTS.whatsapp.label}</span>
                </a>
              </div>

              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-white/16 hover:text-white sm:text-sm"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted" />
                  )}
                  <span>Скопировать Telegram</span>
                  <span className="font-mono text-muted">{CONTACTS.telegram.handle}</span>
                </button>
              </div>

              <p className="mt-4 text-xs text-muted">
                WhatsApp: <span className="font-mono text-zinc-400">{CONTACTS.whatsapp.phone}</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
