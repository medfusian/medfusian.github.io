import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Play, Sparkles } from 'lucide-react'
import { RADAR_POOL, type LeadSignal, type RadarMessage } from '../../data/liveDemo'
import { cn, copyText } from '../../lib/utils'
import { useToast } from '../ui/Toast'

type FeedItem = RadarMessage & { uid: string; state: 'analyzing' | 'done' }

const INITIAL_COUNT = 3
const VISIBLE_COUNT = 4
const ANALYZE_MS = 1100

const SIGNAL: Record<
  LeadSignal,
  { badge: string; tone: string; dot: string; bar: string }
> = {
  lead: {
    badge: 'Коммерческий запрос',
    tone: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
    bar: 'bg-emerald-500',
  },
  weak: {
    badge: 'Слабый интерес',
    tone: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
    dot: 'bg-indigo-400',
    bar: 'bg-indigo-400/70',
  },
  noise: {
    badge: 'Отфильтровано',
    tone: 'border-white/10 bg-white/[0.04] text-zinc-400',
    dot: 'bg-zinc-500',
    bar: 'bg-zinc-600',
  },
}

const SIGNAL_TITLE: Record<LeadSignal, string> = {
  lead: 'Лид',
  weak: 'Сигнал',
  noise: 'Шум',
}

function getVerdict(item: RadarMessage) {
  return `${SIGNAL_TITLE[item.signal]} ${item.score}/10 - ${SIGNAL[item.signal].badge}`
}

export function LeadRadarDemo() {
  const { show } = useToast()
  const [items, setItems] = useState<FeedItem[]>(() =>
    RADAR_POOL.slice(0, INITIAL_COUNT)
      .reverse()
      .map((message) => ({ ...message, uid: `init-${message.id}`, state: 'done' as const })),
  )
  const [analyzing, setAnalyzing] = useState(false)
  const [total, setTotal] = useState(INITIAL_COUNT)
  const [leads, setLeads] = useState(
    RADAR_POOL.slice(0, INITIAL_COUNT).filter((message) => message.signal === 'lead').length,
  )
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const cursor = useRef(INITIAL_COUNT)
  const timer = useRef<number | null>(null)
  const copyTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    },
    [],
  )

  const runNext = () => {
    if (analyzing) return
    const message = RADAR_POOL[cursor.current % RADAR_POOL.length]
    cursor.current += 1
    const uid = `${message.id}-${cursor.current}`

    const next: FeedItem = { ...message, uid, state: 'analyzing' }
    setAnalyzing(true)
    setItems((prev) => [next, ...prev].slice(0, VISIBLE_COUNT))

    timer.current = window.setTimeout(() => {
      setItems((prev) =>
        prev.map((item) => (item.uid === uid ? { ...item, state: 'done' } : item)),
      )
      setAnalyzing(false)
      setTotal((value) => value + 1)
      if (message.signal === 'lead') setLeads((value) => value + 1)
    }, ANALYZE_MS)
  }

  const copyDraft = async (item: FeedItem) => {
    if (!item.draft) return
    const ok = await copyText(item.draft)
    show(ok ? 'Скопировано' : 'Не удалось скопировать', ok ? 'ok' : 'error')
    if (!ok) return
    setCopiedId(item.uid)
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>Мониторинг: 3 чата Telegram и Threads, режим чтения</span>
        </div>

        <button
          type="button"
          onClick={runNext}
          disabled={analyzing}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-50 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-white disabled:cursor-wait disabled:bg-zinc-700 disabled:text-zinc-400 sm:h-10"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>{analyzing ? 'Анализирую...' : 'Прогнать следующее сообщение'}</span>
        </button>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stat label="Перехвачено" value={total} />
        <Stat label="Лидов" value={leads} accent />
        <Stat label="Шум" value={total - leads} />
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {items.map((item, index) =>
            index === 0 ? (
              <motion.article
                key={item.uid}
                layout
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-white/8 bg-[#0b0b0e] p-3.5 sm:p-4"
              >
                <MessageHead item={item} />
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">{item.text}</p>

                {item.state === 'analyzing' ? (
                  <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2.5 text-xs text-zinc-400">
                    <Sparkles className="h-3.5 w-3.5 animate-pulse text-indigo-300" />
                    <span>LLM оценивает намерение</span>
                    <span className="ml-auto flex gap-1" aria-hidden="true">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          className="h-1.5 w-1.5 rounded-full bg-zinc-500"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15 }}
                        />
                      ))}
                    </span>
                  </div>
                ) : (
                  <Verdict item={item} copied={copiedId === item.uid} onCopy={() => copyDraft(item)} />
                )}
              </motion.article>
            ) : (
              <motion.div
                key={item.uid}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 rounded-lg border border-white/8 bg-white/[0.015] px-3 py-2"
              >
                <span
                  className={cn('h-1.5 w-1.5 shrink-0 rounded-full', SIGNAL[item.signal].dot)}
                  aria-hidden="true"
                />
                <span className="hidden shrink-0 text-[11px] text-muted sm:inline">
                  {item.source}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs text-zinc-400">{item.text}</span>
                <span
                  className={cn(
                    'shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium',
                    SIGNAL[item.signal].tone,
                  )}
                >
                  {SIGNAL_TITLE[item.signal]} {item.score}/10
                </span>
              </motion.div>
            ),
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Stat({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
      <p className="truncate text-[11px] text-muted">{label}</p>
      <p
        className={cn(
          'mt-0.5 font-mono text-lg font-semibold',
          accent ? 'text-emerald-400' : 'text-zinc-100',
        )}
      >
        {value}
      </p>
    </div>
  )
}

function MessageHead({ item }: { item: FeedItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
      <span className="rounded-md border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-zinc-300">
        {item.source}
      </span>
      {item.author ? <span>{item.author}</span> : null}
      <span className="ml-auto font-mono">{item.time}</span>
    </div>
  )
}

function Verdict({
  item,
  copied,
  onCopy,
}: {
  item: FeedItem
  copied: boolean
  onCopy: () => void
}) {
  const signal = SIGNAL[item.signal]

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="mt-3 grid gap-2.5 lg:grid-cols-12"
    >
      <div className="rounded-lg border border-white/8 bg-white/[0.02] p-3 lg:col-span-5">
        <p className="eyebrow text-muted">Оценка LLM</p>
        <span
          className={cn(
            'mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
            signal.tone,
          )}
        >
          <span className={cn('h-1.5 w-1.5 rounded-full', signal.dot)} aria-hidden="true" />
          {getVerdict(item)}
        </span>
        <div className="mt-2.5 flex gap-1" aria-hidden="true">
          {Array.from({ length: 10 }, (_, index) => (
            <span
              key={index}
              className={cn(
                'h-1 flex-1 rounded-full',
                index < item.score ? signal.bar : 'bg-white/[0.07]',
              )}
            />
          ))}
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">{item.reason}</p>
      </div>

      <div className="flex flex-col rounded-lg border border-white/8 bg-white/[0.02] p-3 lg:col-span-7">
        <div className="flex items-center justify-between gap-2">
          <p className="eyebrow text-muted">Черновик ответа</p>
          {item.draft ? (
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2 text-[11px] text-zinc-300 transition-colors hover:border-white/16 hover:text-white"
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copied ? 'Скопировано' : 'Скопировать'}</span>
            </button>
          ) : null}
        </div>
        {item.draft ? (
          <p className="mt-2 text-[13px] leading-relaxed text-zinc-200">{item.draft}</p>
        ) : (
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Ответ не нужен. Сообщение не попадет в отдел продаж.
          </p>
        )}
      </div>
    </motion.div>
  )
}
