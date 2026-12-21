import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Check, FileText, RotateCcw } from 'lucide-react'
import {
  CRM_FIELDS,
  GREETING,
  LEAD_NAME,
  SCENARIOS,
  STATUS_BOOKED,
  STATUS_NEW,
  type CrmField,
  type LeadStatus,
  type ReplyPart,
  type Scenario,
} from '../../data/liveDemo'
import { cn } from '../../lib/utils'

type ChatMessage =
  | { id: string; role: 'user'; text: string; scenarioId: string }
  | {
      id: string
      role: 'bot'
      parts: ReplyPart[]
      typed: number
      total: number
      complete: boolean
      scenarioId: string
    }

type CrmValues = Partial<Record<CrmField, string>>

const GREETING_MESSAGE: ChatMessage = {
  id: 'greeting',
  role: 'bot',
  parts: GREETING,
  typed: 0,
  total: 0,
  complete: true,
  scenarioId: 'greeting',
}

function getLayout(parts: ReplyPart[]) {
  let offset = 0
  return parts.map((part) => {
    const start = offset
    if (part.kind === 'text') offset += part.text.length
    return { part, start }
  })
}

function getTotal(parts: ReplyPart[]) {
  return parts.reduce((sum, part) => sum + (part.kind === 'text' ? part.text.length : 0), 0)
}

const STATUS_TONE: Record<LeadStatus['tone'], string> = {
  slate: 'border-white/10 bg-white/[0.04] text-zinc-300',
  cold: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
  emerald: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
}

export function ManagerDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING_MESSAGE])
  const [crm, setCrm] = useState<CrmValues>({})
  const [status, setStatus] = useState<LeadStatus>(STATUS_NEW)
  const [done, setDone] = useState<string[]>([])
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const listRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const interval = useRef<number | null>(null)
  const pending = useRef<{ scenario: Scenario; botId: string } | null>(null)

  const stopAll = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
    if (interval.current !== null) {
      window.clearInterval(interval.current)
      interval.current = null
    }
  }, [])

  useEffect(() => stopAll, [stopAll])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  const applyFields = useCallback((scenario: Scenario) => {
    setCrm((prev) => {
      const next: CrmValues = { ...prev, name: prev.name ?? LEAD_NAME }
      for (const field of scenario.fields) {
        next[field.field] = field.value
      }
      return next
    })
  }, [])

  const markDone = useCallback((scenario: Scenario) => {
    setDone((prev) => (prev.includes(scenario.id) ? prev : [...prev, scenario.id]))
    setStatus((prev) => (scenario.status.rank >= prev.rank ? scenario.status : prev))
  }, [])

  /** Досрочно завершаем текущий ответ бота, если клиент нажал следующий запрос */
  const finishPending = useCallback(() => {
    const current = pending.current
    if (!current) return
    pending.current = null
    stopAll()
    const { scenario, botId } = current
    setMessages((prev) =>
      prev.map((message) =>
        message.id === botId && message.role === 'bot'
          ? { ...message, typed: message.total, complete: true }
          : message,
      ),
    )
    applyFields(scenario)
    markDone(scenario)
    setBusy(false)
  }, [applyFields, markDone, stopAll])

  const runScenario = (scenario: Scenario) => {
    finishPending()

    const stamp = Date.now()
    const userId = `user-${scenario.id}-${stamp}`
    const botId = `bot-${scenario.id}-${stamp}`
    const total = getTotal(scenario.parts)

    pending.current = { scenario, botId }
    setBusy(true)
    if (scenario.id === 'measure') setSelectedSlot(null)

    // Повторный клик по сценарию перезапускает его с чистого листа
    setMessages((prev) => [
      ...prev.filter((message) => message.scenarioId !== scenario.id),
      { id: userId, role: 'user', text: scenario.question, scenarioId: scenario.id },
    ])

    timers.current.push(
      window.setTimeout(() => {
        setCrm((prev) => ({ ...prev, name: prev.name ?? LEAD_NAME }))
      }, 250),
    )

    scenario.fields.forEach((field, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setCrm((prev) => ({ ...prev, name: prev.name ?? LEAD_NAME, [field.field]: field.value }))
        }, 1100 + index * 420),
      )
    })

    timers.current.push(
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: botId,
            role: 'bot',
            parts: scenario.parts,
            typed: 0,
            total,
            complete: false,
            scenarioId: scenario.id,
          },
        ])
      }, 500),
    )

    timers.current.push(
      window.setTimeout(() => {
        let typed = 0
        interval.current = window.setInterval(() => {
          typed = Math.min(total, typed + 2)
          const finished = typed >= total
          setMessages((prev) =>
            prev.map((message) =>
              message.id === botId && message.role === 'bot'
                ? { ...message, typed, complete: finished }
                : message,
            ),
          )
          if (!finished) return

          if (interval.current !== null) {
            window.clearInterval(interval.current)
            interval.current = null
          }
          pending.current = null
          setBusy(false)
          markDone(scenario)
        }, 18)
      }, 1400),
    )
  }

  const reset = () => {
    stopAll()
    pending.current = null
    setBusy(false)
    setMessages([GREETING_MESSAGE])
    setCrm({})
    setStatus(STATUS_NEW)
    setDone([])
    setSelectedSlot(null)
  }

  const chooseSlot = (slot: string) => {
    setSelectedSlot(slot)
    setCrm((prev) => ({ ...prev, name: prev.name ?? LEAD_NAME, measure: slot }))
    setStatus((prev) => (STATUS_BOOKED.rank >= prev.rank ? STATUS_BOOKED : prev))
  }

  const filledCount = CRM_FIELDS.filter((field) =>
    field.key === 'status' ? status.rank > 0 : Boolean(crm[field.key]),
  ).length

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Чат */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/8 bg-[#0b0b0e] lg:col-span-7">
        <div className="flex items-center gap-3 border-b border-white/8 px-3.5 py-2.5">
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-zinc-200">
            <Bot className="h-4 w-4" />
            <span
              className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b0b0e] bg-emerald-500"
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-zinc-100">ИИ-менеджер</p>
            <p className="truncate text-[11px] text-muted">
              <span className="min-[375px]:hidden">WhatsApp · онлайн</span>
              <span className="hidden min-[375px]:inline">WhatsApp · отвечает за секунды</span>
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            aria-label="Сбросить диалог"
            className="ml-auto inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 text-xs text-zinc-400 transition-colors hover:border-white/16 hover:text-zinc-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Сбросить</span>
          </button>
        </div>

        <div
          ref={listRef}
          className="thin-scroll h-[300px] overflow-y-auto px-3.5 py-3 sm:h-[340px]"
          aria-live="polite"
        >
          <div className="flex flex-col gap-2.5">
            {messages.map((message) =>
              message.role === 'user' ? (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex justify-end"
                >
                  <p className="max-w-[88%] rounded-2xl rounded-br-md border border-indigo-400/20 bg-indigo-500/15 px-3.5 py-2 text-sm text-indigo-50 sm:max-w-[78%]">
                    {message.text}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex justify-start"
                >
                  <BotBubble
                    message={message}
                    selectedSlot={selectedSlot}
                    onSelectSlot={chooseSlot}
                  />
                </motion.div>
              ),
            )}
          </div>
        </div>

        <div className="border-t border-white/8 p-3">
          <p className="mb-2 text-[11px] text-muted">Быстрые запросы клиента:</p>
          <div className="grid gap-1.5 sm:grid-cols-3">
            {SCENARIOS.map((scenario) => {
              const isDone = done.includes(scenario.id)
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => runScenario(scenario)}
                  className={cn(
                    'flex min-h-10 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs leading-snug transition-colors',
                    isDone
                      ? 'border-white/8 bg-white/[0.02] text-zinc-400 hover:border-white/16 hover:text-zinc-200'
                      : 'border-white/12 bg-white/[0.05] text-zinc-100 hover:border-white/24 hover:bg-white/[0.08]',
                  )}
                >
                  <span>{scenario.question}</span>
                  {isDone ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Карточка заявки */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/8 bg-[#0b0b0e] lg:col-span-5">
        <div className="flex items-center gap-2.5 border-b border-white/8 px-4 py-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/[0.05] text-zinc-300">
            <FileText className="h-3.5 w-3.5" />
          </span>
          <p className="text-sm font-medium text-zinc-100">Карточка заявки</p>
          <span className="ml-auto font-mono text-[11px] text-muted">CRM</span>
        </div>

        <dl className="flex-1 divide-y divide-white/[0.06] px-4">
          {CRM_FIELDS.map((field) => {
            const value = crm[field.key]
            return (
              <div
                key={field.key}
                className="grid grid-cols-[76px_1fr] items-start gap-3 py-2.5 sm:grid-cols-[92px_1fr]"
              >
                <dt className="pt-0.5 text-xs text-muted">{field.label}</dt>
                <dd className="min-w-0 text-[13px] leading-snug text-zinc-200">
                  {field.key === 'status' ? (
                    <StatusBadge status={status} />
                  ) : value ? (
                    <motion.span
                      key={value}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="inline-block"
                    >
                      {value}
                    </motion.span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </dd>
              </div>
            )
          })}
        </dl>

        <div className="flex items-center justify-between gap-3 border-t border-white/8 px-4 py-2.5 text-[11px] text-muted">
          <span>
            Заполнено {filledCount} из {CRM_FIELDS.length}
          </span>
          <span className="flex items-center gap-1.5 font-mono">
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                busy ? 'animate-pulse bg-emerald-400' : status.rank > 0 ? 'bg-emerald-500' : 'bg-zinc-600',
              )}
              aria-hidden="true"
            />
            {busy ? 'синхронизация' : status.rank > 0 ? 'передано в CRM' : 'ожидание диалога'}
          </span>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <motion.span
      key={status.label}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium',
        STATUS_TONE[status.tone],
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          status.tone === 'emerald'
            ? 'bg-emerald-400'
            : status.tone === 'cold'
              ? 'bg-indigo-400'
              : 'bg-zinc-500',
        )}
        aria-hidden="true"
      />
      {status.label}
    </motion.span>
  )
}

type BotBubbleProps = {
  message: Extract<ChatMessage, { role: 'bot' }>
  selectedSlot: string | null
  onSelectSlot: (slot: string) => void
}

function BotBubble({ message, selectedSlot, onSelectSlot }: BotBubbleProps) {
  const layout = getLayout(message.parts)
  const typed = message.complete ? getTotal(message.parts) : message.typed
  const waiting = !message.complete && typed === 0

  return (
    <div className="max-w-[94%] rounded-2xl rounded-bl-md border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-200 sm:max-w-[84%]">
      {waiting ? <TypingDots /> : null}

      {layout.map(({ part, start }, index) => {
        if (part.kind === 'text') {
          const visible = typed - start
          if (visible <= 0) return null
          const isCurrent = !message.complete && visible <= part.text.length
          return (
            <p key={index} className={cn(index > 0 && 'mt-2')}>
              {part.text.slice(0, visible)}
              {isCurrent ? (
                <span
                  className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] animate-pulse bg-emerald-400"
                  aria-hidden="true"
                />
              ) : null}
            </p>
          )
        }

        if (typed < start) return null

        if (part.kind === 'calc') {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="my-2 overflow-hidden rounded-lg border border-white/8 bg-black/30"
            >
              <dl className="divide-y divide-white/[0.06] px-3">
                {part.rows.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3 py-1.5 text-xs">
                    <dt className="text-zinc-400">{label}</dt>
                    <dd className="shrink-0 font-mono text-zinc-200">{value}</dd>
                  </div>
                ))}
                {part.total ? (
                  <div className="flex items-center justify-between gap-3 py-2 text-xs">
                    <dt className="font-medium text-zinc-200">{part.total[0]}</dt>
                    <dd className="shrink-0 font-mono font-semibold text-emerald-400">{part.total[1]}</dd>
                  </div>
                ) : null}
              </dl>
            </motion.div>
          )
        }

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mt-2 flex flex-wrap gap-1.5"
          >
            {part.options.map((slot) => {
              const active = selectedSlot === slot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onSelectSlot(slot)}
                  aria-pressed={active}
                  className={cn(
                    'min-h-8 rounded-lg border px-2.5 py-1.5 text-xs transition-colors',
                    active
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                      : 'border-white/12 bg-white/[0.04] text-zinc-200 hover:border-white/24 hover:bg-white/[0.08]',
                  )}
                >
                  {slot}
                </button>
              )
            })}
          </motion.div>
        )
      })}
    </div>
  )
}

function TypingDots() {
  return (
    <div className="flex h-5 items-center gap-1" aria-label="Бот печатает">
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-1.5 w-1.5 rounded-full bg-zinc-500"
          animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.14, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
