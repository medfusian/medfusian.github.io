import { Fragment } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bell,
  Brain,
  ChevronRight,
  Database,
  MessageSquare,
  Play,
  Workflow,
} from 'lucide-react'
import type { MockupKind } from '../data/projects'
import { cn } from '../lib/utils'

/**
 * Встроенные UI-мокапы проектов.
 * Все сделано на верстке и SVG, без внешних картинок, которые могут не загрузиться.
 */
export function ProjectMockup({ kind }: { kind: MockupKind }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-full overflow-hidden rounded-xl border border-white/8 bg-[#0b0b0e] p-3.5 text-left"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 30%, black 100%)',
          maskImage: 'linear-gradient(to bottom, transparent 30%, black 100%)',
        }}
      />
      <div className="relative h-full">
        {kind === 'orders' ? <OrdersMockup /> : null}
        {kind === 'radar' ? <RadarMockup /> : null}
        {kind === 'spread' ? <SpreadMockup /> : null}
        {kind === 'cad' ? <CadMockup /> : null}
        {kind === 'media' ? <MediaMockup /> : null}
        {kind === 'flow' ? <FlowMockup /> : null}
      </div>
    </div>
  )
}

function MockupHead({ title, meta, live }: { title: string; meta: string; live?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[11px]">
      <span className="truncate text-zinc-400">{title}</span>
      <span
        className={cn(
          'flex shrink-0 items-center gap-1.5 font-mono',
          live ? 'text-emerald-400' : 'text-muted',
        )}
      >
        {live ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> : null}
        {meta}
      </span>
    </div>
  )
}

function MockupFoot({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-[11px] text-muted">
      <span className="truncate">{label}</span>
      <span className="shrink-0 font-mono text-zinc-300">{value}</span>
    </div>
  )
}

function OrdersMockup() {
  const orders = [
    { id: '#4821', slot: 'proxy-07', state: 'Выдано', lead: true },
    { id: '#4822', slot: 'proxy-03', state: 'Выдано', lead: true },
    { id: '#4823', slot: 'proxy-11', state: 'Проверка', lead: false },
  ]
  const slots = [true, true, true, true, true, false]

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <MockupHead title="Заказы · автовыдача" meta="24/7" live />

      <div className="space-y-1.5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-2 py-2 text-xs"
          >
            <span className="font-mono text-muted">{order.id}</span>
            <span className="truncate font-mono text-zinc-300">{order.slot}</span>
            <span
              className={cn(
                'ml-auto shrink-0 rounded-full border px-2 py-0.5 text-[11px]',
                order.lead
                  ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                  : 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
              )}
            >
              {order.state}
            </span>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span>Прокси-слоты</span>
          <span className="font-mono">5 активных · 1 резерв</span>
        </div>
        <div className="mt-1.5 grid grid-cols-6 gap-1">
          {slots.map((active, index) => (
            <span
              key={index}
              className={cn(
                'h-1.5 rounded-full',
                active ? 'bg-emerald-500/80' : 'bg-indigo-400/60',
              )}
            />
          ))}
        </div>
      </div>

      <MockupFoot label="Диагностика сессий" value="OK" />
    </div>
  )
}

function RadarMockup() {
  const rows = [
    { text: 'Ищу, кто сделает кухню', score: 9, lead: true },
    { text: 'Продам диван б/у', score: 2, lead: false },
    { text: 'Нужен бот для заявок', score: 8, lead: true },
  ]

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <MockupHead title="Скоринг намерения" meta="LLM" />

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.text}
            className="rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs text-zinc-300">{row.text}</span>
              <span
                className={cn(
                  'shrink-0 font-mono text-xs',
                  row.lead ? 'text-emerald-400' : 'text-muted',
                )}
              >
                {row.score}/10
              </span>
            </div>
            <div className="mt-1.5 flex gap-0.5">
              {Array.from({ length: 10 }, (_, index) => (
                <span
                  key={index}
                  className={cn(
                    'h-1 flex-1 rounded-full',
                    index < row.score
                      ? row.lead
                        ? 'bg-emerald-500'
                        : 'bg-zinc-600'
                      : 'bg-white/[0.07]',
                  )}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-[11px]">
        <span className="text-muted">Черновик ответа</span>
        <span className="flex shrink-0 items-center gap-1 text-emerald-400">
          готов
          <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  )
}

function SpreadMockup() {
  const supplierA = '10,19 56.7,26.2 103.3,22.6 150,29.8 196.7,28 243.3,33.4 290,37'
  const supplierB = '10,69.4 56.7,74.8 103.3,65.8 150,76.6 196.7,71.2 243.3,78.4 290,82'
  const areaB = `10,100 ${supplierB} 290,100`

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <MockupHead title="Цены · 7 дней" meta="Маржа 21.7%" live />

      <svg viewBox="0 0 300 100" className="h-auto w-full" role="presentation">
        <defs>
          <linearGradient id="spread-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 50, 80].map((y) => (
          <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}
        <polygon points={areaB} fill="url(#spread-fill)" />
        <polyline
          points={supplierA}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <polyline
          points={supplierB}
          fill="none"
          stroke="#10B981"
          strokeWidth="1.75"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="290" cy="37" r="3" fill="#94A3B8" />
        <circle cx="290" cy="82" r="3.5" fill="#10B981" />
      </svg>

      <dl className="space-y-1 text-[11px]">
        <PriceRow className="bg-slate-400" label="Поставщик А" value="5 200 руб." />
        <PriceRow className="bg-emerald-500" label="Поставщик Б" value="4 900 руб." />
        <PriceRow className="border-t border-dashed border-zinc-500" label="Конкурент" value="8 900 руб." />
      </dl>

      <div className="flex items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-[11px] text-muted">
        <span className="flex items-center gap-1.5">
          <Bell className="h-3 w-3 text-emerald-400" />
          Алерт в Telegram
        </span>
        <span className="font-mono text-zinc-300">сейчас</span>
      </div>
    </div>
  )
}

function PriceRow({ className, label, value }: { className: string; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="flex items-center gap-2 text-zinc-400">
        <span className={cn('h-1.5 w-3 rounded-full', className)} />
        {label}
      </dt>
      <dd className="font-mono text-zinc-200">{value}</dd>
    </div>
  )
}

function CadMockup() {
  const models = [
    { name: 'Кронштейн А2', margin: 42, keep: true },
    { name: 'Корпус Б7', margin: 31, keep: true },
    { name: 'Крышка В1', margin: 18, keep: false },
  ]

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <MockupHead title="Отбор по маржинальности" meta="LLM" />

      <div className="grid grid-cols-[104px_1fr] items-center gap-3 sm:grid-cols-[128px_1fr]">
        <svg viewBox="0 30 160 140" className="h-auto w-full" role="presentation">
          <g stroke="rgba(255,255,255,0.34)" strokeWidth="1" strokeLinejoin="round" fill="none">
            <path d="M60 50 137.9 95 94.6 120 16.7 75Z" fill="rgba(255,255,255,0.05)" />
            <path d="M60 95 60 50 16.7 75 16.7 120Z" />
            <path d="M60 95 137.9 140 137.9 95 60 50Z" />
          </g>
          <g stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="3 3" fill="none">
            <path d="M16.7 120 94.6 165 137.9 140" />
            <path d="M94.6 165 94.6 120" />
          </g>
          <g stroke="rgba(129,140,248,0.7)" strokeWidth="1" fill="none">
            <path d="M60 108 137.9 153" />
            <path d="M60 104v8M137.9 149v8" />
            <path d="M60 108 16.7 133" />
            <path d="M60 104v8M16.7 129v8" />
            <path d="M49 52v45" />
            <path d="M45 52h8M45 97h8" />
          </g>
          <g fill="#94A3B8" fontSize="9" fontFamily="monospace">
            <text x="99" y="142" textAnchor="middle" transform="rotate(30 99 142)">
              120
            </text>
            <text x="36" y="131" textAnchor="middle" transform="rotate(-30 36 131)">
              60
            </text>
            <text x="40" y="78" textAnchor="end">
              40
            </text>
          </g>
        </svg>

        <div className="space-y-1.5">
          {models.map((model) => (
            <div
              key={model.name}
              className="rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1.5"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className={cn('truncate', model.keep ? 'text-zinc-300' : 'text-muted')}>
                  {model.name}
                </span>
                <span
                  className={cn('shrink-0 font-mono', model.keep ? 'text-emerald-400' : 'text-muted')}
                >
                  {model.margin}%
                </span>
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <span
                  className={cn('block h-full rounded-full', model.keep ? 'bg-emerald-500' : 'bg-zinc-600')}
                  style={{ width: `${model.margin * 2}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <MockupFoot label="Параметрический чертеж" value="CAD" />
    </div>
  )
}

function MediaMockup() {
  const tracks = [
    { label: 'Видео', color: 'bg-slate-500/60', clips: [40, 25, 35] },
    { label: 'Субтитры', color: 'bg-indigo-400/60', clips: [30, 45, 25] },
    { label: 'Озвучка', color: 'bg-emerald-500/70', clips: [100] },
  ]
  const steps = ['Whisper', 'Перевод', 'TTS', 'FFmpeg', 'Публикация']

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <MockupHead title="Ролик 9:16 · сборка" meta="00:42" />

      <div className="grid grid-cols-[72px_1fr] items-center gap-3 sm:grid-cols-[84px_1fr]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-lg border border-white/10 bg-gradient-to-b from-slate-800/70 via-slate-900 to-zinc-950">
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
              <Play className="h-3 w-3 translate-x-[1px] fill-white text-white" />
            </span>
          </span>
          <span className="absolute inset-x-2 bottom-2 space-y-1">
            <span className="block h-1 w-full rounded-full bg-white/70" />
            <span className="block h-1 w-4/5 rounded-full bg-white/50" />
          </span>
        </div>

        <div className="space-y-2">
          {tracks.map((track) => (
            <div key={track.label}>
              <p className="text-[10px] text-muted">{track.label}</p>
              <div className="mt-1 flex gap-1">
                {track.clips.map((width, index) => (
                  <span
                    key={index}
                    className={cn('h-3 rounded-sm', track.color)}
                    style={{ width: `${width}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-1 gap-y-1 border-t border-white/8 pt-2.5 text-[10px] text-zinc-400">
        {steps.map((step, index) => (
          <Fragment key={step}>
            <span className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5">{step}</span>
            {index < steps.length - 1 ? (
              <ChevronRight className="h-2.5 w-2.5 shrink-0 text-zinc-600" />
            ) : null}
          </Fragment>
        ))}
      </div>
    </div>
  )
}

function FlowMockup() {
  const nodes = [
    { label: 'Telegram', short: 'TG', icon: MessageSquare },
    { label: 'n8n', short: 'n8n', icon: Workflow },
    { label: 'LLM', short: 'LLM', icon: Brain },
    { label: 'CRM', short: 'CRM', icon: Database },
  ]
  const bars = [38, 52, 46, 64, 58, 76, 92]

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <MockupHead title="Сценарий" meta="активен" live />

      <div className="flex items-center">
        {nodes.map((node, index) => {
          const Icon = node.icon
          return (
            <Fragment key={node.label}>
              <div className="flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg border border-white/8 bg-white/[0.02] px-0.5 py-2 sm:px-1">
                <Icon className="h-3.5 w-3.5 text-zinc-300" />
                <span className="w-full truncate text-center text-[10px] text-zinc-400">
                  <span className="min-[360px]:hidden">{node.short}</span>
                  <span className="hidden min-[360px]:inline">{node.label}</span>
                </span>
              </div>
              {index < nodes.length - 1 ? (
                <span className="relative h-px w-3 shrink-0 bg-white/14">
                  <motion.span
                    className="absolute -top-[1.5px] h-1 w-1 rounded-full bg-emerald-400"
                    animate={{ left: ['0%', '100%'], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: index * 0.35,
                    }}
                  />
                </span>
              ) : null}
            </Fragment>
          )
        })}
      </div>

      <div>
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span>Дашборд продаж</span>
          <span className="font-mono">Qlik Sense</span>
        </div>
        <div className="mt-2 flex h-12 items-end gap-1">
          {bars.map((height, index) => (
            <span
              key={index}
              className={cn(
                'flex-1 rounded-t-sm',
                index === bars.length - 1 ? 'bg-emerald-500' : 'bg-white/10',
              )}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
