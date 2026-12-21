import { useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'
import {
  FEES,
  MARKUP_DEFAULT,
  MARKUP_MAX,
  MARKUP_MIN,
  PRODUCT,
  SUPPLIERS,
  TARGET_MARGIN,
  calcMargin,
} from '../../data/liveDemo'
import { cn, formatMoney, formatNumber } from '../../lib/utils'

export function MarginDemo() {
  const [supplierId, setSupplierId] = useState(SUPPLIERS[1].id)
  const [markup, setMarkup] = useState(MARKUP_DEFAULT)

  const supplier = SUPPLIERS.find((item) => item.id === supplierId) ?? SUPPLIERS[0]
  const calc = calcMargin(supplier.price, markup)
  const belowTarget = calc.margin < TARGET_MARGIN
  const priceDiff = calc.price - PRODUCT.competitorPrice
  const progress = ((markup - MARKUP_MIN) / (MARKUP_MAX - MARKUP_MIN)) * 100

  const base = Math.max(calc.price, supplier.price + calc.fees)
  const costShare = (supplier.price / base) * 100
  const feesShare = (calc.fees / base) * 100
  const netShare = calc.net > 0 ? (calc.net / base) * 100 : 0

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Управление */}
      <div className="rounded-xl border border-white/8 bg-[#0b0b0e] p-4 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <p className="eyebrow text-muted">Поставщик</p>
          <span className="text-[11px] text-muted">цена закупки, руб.</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Поставщик">
          {SUPPLIERS.map((item) => {
            const active = item.id === supplier.id
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSupplierId(item.id)}
                aria-label={`${item.name}, ${formatMoney(item.price)}`}
                className={cn(
                  'rounded-lg border px-2 py-2 text-left transition-colors',
                  active
                    ? 'border-white/20 bg-white/[0.07] text-zinc-50'
                    : 'border-white/8 bg-white/[0.02] text-zinc-400 hover:border-white/14 hover:text-zinc-200',
                )}
              >
                <span className="block truncate text-[11px] sm:text-xs">
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.name}</span>
                </span>
                <span className="mt-0.5 block truncate font-mono text-xs font-medium sm:text-sm">
                  {formatNumber(item.price)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="markup-range" className="eyebrow text-muted">
              Желаемая наценка
            </label>
            <span className="font-mono text-sm font-semibold text-zinc-50">{markup}%</span>
          </div>
          <input
            id="markup-range"
            type="range"
            className="range mt-1.5"
            min={MARKUP_MIN}
            max={MARKUP_MAX}
            step={5}
            value={markup}
            onChange={(event) => setMarkup(Number(event.target.value))}
            style={{ '--range-progress': `${progress}%` } as CSSProperties}
          />
          <div className="flex justify-between font-mono text-[11px] text-muted">
            <span>{MARKUP_MIN}%</span>
            <span>{MARKUP_MAX}%</span>
          </div>
        </div>

        <dl className="mt-4 space-y-2 border-t border-white/8 pt-4 text-xs">
          <Row label="Закупка" value={formatMoney(supplier.price)} mono />
          <Row label="Срок поставки" value={`${supplier.days} дн.`} />
          <Row label="Минимальная партия" value={supplier.batch} />
          <Row label="Цена конкурента" value={formatMoney(PRODUCT.competitorPrice)} mono />
        </dl>
      </div>

      {/* Расчет и алерт */}
      <div className="grid gap-4 lg:col-span-7">
        <div className="rounded-xl border border-white/8 bg-[#0b0b0e] p-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Metric label="Цена продажи" shortLabel="Цена" value={formatMoney(calc.price)} />
            <Metric label="Комиссии" shortLabel="Комиссии" value={formatMoney(calc.fees)} />
            <Metric
              label="Чистая маржа"
              shortLabel="Маржа"
              value={formatMoney(calc.net)}
              hint={`${calc.margin.toFixed(1)}%`}
              tone={calc.net < 0 ? 'negative' : belowTarget ? 'neutral' : 'positive'}
            />
          </div>

          <div className="mt-4">
            <div className="flex h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full bg-slate-500/70"
                animate={{ width: `${costShare}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
              <motion.div
                className="h-full bg-indigo-400/60"
                animate={{ width: `${feesShare}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
              <motion.div
                className="h-full bg-emerald-500"
                animate={{ width: `${netShare}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
              <Legend className="bg-slate-500/70" label="Себестоимость" />
              <Legend className="bg-indigo-400/60" label="Комиссии" />
              <Legend className="bg-emerald-500" label="Чистая маржа" />
            </div>
          </div>

          <dl className="mt-4 grid gap-x-6 gap-y-1.5 border-t border-white/8 pt-3 text-xs sm:grid-cols-2">
            {FEES.map((fee) => (
              <div key={fee.label} className="flex items-center justify-between gap-2">
                <dt className="text-muted">{fee.label}</dt>
                <dd className="font-mono text-zinc-300">
                  {fee.percent !== undefined
                    ? `${fee.percent}% · ${formatMoney((calc.price * fee.percent) / 100)}`
                    : formatMoney(fee.fixed ?? 0)}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            Цена для маржи {TARGET_MARGIN}%:{' '}
            <span className="font-mono text-zinc-200">{formatMoney(calc.targetPrice)}</span>{' '}
            {priceDiff <= 0 ? (
              <span>
                Вы ниже конкурента на{' '}
                <span className="font-mono text-emerald-400">{formatMoney(-priceDiff)}</span>
              </span>
            ) : (
              <span>
                Вы выше конкурента на{' '}
                <span className="font-mono text-zinc-200">{formatMoney(priceDiff)}</span>
              </span>
            )}
          </p>
        </div>

        {/* Превью алерта */}
        <div className="rounded-xl border border-white/8 bg-[#0b0b0e] p-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-zinc-200">
              <Bot className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-zinc-100">Spread-Radar</p>
              <p className="text-[11px] text-muted">бот · отдел закупок</p>
            </div>
            <span className="ml-auto font-mono text-[11px] text-muted">сейчас</span>
          </div>

          <div className="mt-3 rounded-2xl rounded-tl-md border border-white/8 bg-white/[0.03] px-3.5 py-3">
            <p
              className={cn(
                'flex items-center gap-2 text-sm font-medium',
                belowTarget ? 'text-zinc-300' : 'text-emerald-300',
              )}
            >
              <span
                className={cn(
                  'h-2 w-2 shrink-0 rounded-full',
                  belowTarget ? 'bg-zinc-500' : 'bg-emerald-400',
                )}
                aria-hidden="true"
              />
              <span>
                Маржа {calc.margin.toFixed(1)}% - {belowTarget ? 'ниже' : 'выше'} порога{' '}
                {TARGET_MARGIN}%
              </span>
            </p>
            <div className="mt-2 space-y-1 text-xs leading-relaxed text-zinc-300">
              <p>{PRODUCT.name}</p>
              <p>
                {supplier.name}: {formatMoney(supplier.price)}, {supplier.days} дн.
              </p>
              <p>
                Цена: {formatMoney(calc.price)} (наценка {markup}%)
              </p>
              <p>Комиссии: {formatMoney(calc.fees)}</p>
              <p className="font-medium text-zinc-100">
                Чистыми: {formatMoney(calc.net)} с единицы
              </p>
              <p className="text-zinc-400">
                Конкурент: {formatMoney(PRODUCT.competitorPrice)}, вы{' '}
                {priceDiff <= 0
                  ? `ниже на ${formatMoney(-priceDiff)}`
                  : `выше на ${formatMoney(priceDiff)}`}
              </p>
            </div>
          </div>

          <p className="mt-3 flex items-center gap-2 text-[11px] text-muted">
            <span
              className={cn(
                'h-1.5 w-1.5 shrink-0 rounded-full',
                belowTarget ? 'bg-zinc-600' : 'animate-pulse bg-emerald-400',
              )}
              aria-hidden="true"
            />
            <span>
              {belowTarget
                ? `Алерт не отправлен: маржа ниже порога ${TARGET_MARGIN}%`
                : 'Алерт уйдет в Telegram отдела закупок'}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-muted">{label}</dt>
      <dd className={cn('text-zinc-200', mono && 'font-mono')}>{value}</dd>
    </div>
  )
}

function Metric({
  label,
  shortLabel,
  value,
  hint,
  tone = 'neutral',
}: {
  label: string
  shortLabel: string
  value: string
  hint?: string
  tone?: 'neutral' | 'positive' | 'negative'
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2.5 sm:block sm:px-2.5 sm:py-2">
      <p className="truncate text-[11px] text-muted">
        <span className="sm:hidden">{shortLabel}</span>
        <span className="hidden sm:inline">{label}</span>
      </p>
      <div className="flex shrink-0 items-baseline gap-2 sm:block">
        <p
          className={cn(
            'font-mono text-sm font-semibold sm:mt-0.5 sm:text-base',
            tone === 'positive' && 'text-emerald-400',
            tone === 'negative' && 'text-rose-400',
            tone === 'neutral' && 'text-zinc-100',
          )}
        >
          {value}
        </p>
        {hint ? (
          <p
            className={cn(
              'font-mono text-[11px]',
              tone === 'positive' && 'text-emerald-400/80',
              tone === 'negative' && 'text-rose-400/80',
              tone === 'neutral' && 'text-muted',
            )}
          >
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn('h-1.5 w-1.5 rounded-full', className)} aria-hidden="true" />
      {label}
    </span>
  )
}
