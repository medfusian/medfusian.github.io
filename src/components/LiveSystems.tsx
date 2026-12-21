import { useState, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Radar, TrendingUp } from 'lucide-react'
import { cn } from '../lib/utils'
import { Reveal } from './ui/Reveal'
import { ManagerDemo } from './live/ManagerDemo'
import { LeadRadarDemo } from './live/LeadRadarDemo'
import { MarginDemo } from './live/MarginDemo'

const TABS = [
  {
    id: 'manager',
    label: 'ИИ-менеджер',
    suffix: 'WhatsApp / TG',
    short: 'ИИ-менеджер',
    icon: MessageSquare,
  },
  { id: 'radar', label: 'ИИ-радар лидов', short: 'Радар лидов', icon: Radar },
  { id: 'margin', label: 'Мониторинг цен и маржи', short: 'Цены и маржа', icon: TrendingUp },
] as const

type TabId = (typeof TABS)[number]['id']

const panelMotion = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
}

export function LiveSystems() {
  const [activeId, setActiveId] = useState<TabId>('manager')

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const index = TABS.findIndex((tab) => tab.id === activeId)
    const next = event.key === 'ArrowRight' ? (index + 1) % TABS.length : (index - 1 + TABS.length) % TABS.length
    const nextTab = TABS[next]
    setActiveId(nextTab.id)
    document.getElementById(`live-tab-${nextTab.id}`)?.focus()
  }

  return (
    <section id="interactive" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-emerald-400">Интерактив</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl">
            Как работают системы вживую
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Три сценария, которые можно потыкать. Так выглядят ИИ-менеджер, радар лидов и мониторинг
            маржи изнутри.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 sm:mt-10">
          <div className="overflow-hidden rounded-2xl border border-white/8 bg-[#0c0c0f]/90 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            {/* Шапка окна */}
            <div className="flex h-9 items-center gap-3 border-b border-white/8 px-3.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              </div>
              <span className="truncate font-mono text-[11px] text-muted">medfusian / live-demo</span>
              <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                симуляция
              </span>
            </div>

            {/* Вкладки */}
            <div
              role="tablist"
              aria-label="Сценарии"
              onKeyDown={onKeyDown}
              className="grid grid-cols-3 gap-1 border-b border-white/8 p-1.5 sm:gap-1.5 sm:p-2"
            >
              {TABS.map((tab) => {
                const active = tab.id === activeId
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    id={`live-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`live-panel-${tab.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      'relative flex min-h-10 items-center justify-center gap-2 rounded-lg px-1 py-2 text-xs font-medium transition-colors sm:px-2 sm:text-sm',
                      active ? 'text-zinc-50' : 'text-muted hover:text-zinc-300',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="live-tab-indicator"
                        className="absolute inset-0 rounded-lg border border-white/10 bg-white/[0.06]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <Icon className="relative hidden h-4 w-4 shrink-0 sm:block" />
                    <span className="relative md:hidden">{tab.short}</span>
                    <span className="relative hidden md:inline">
                      {tab.label}
                      {'suffix' in tab ? (
                        <span className="ml-1.5 hidden font-normal text-muted lg:inline">
                          {tab.suffix}
                        </span>
                      ) : null}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Панели. Все смонтированы, чтобы состояние сохранялось при переключении */}
            <div className="p-2 sm:p-5 lg:min-h-[600px]">
              {TABS.map((tab) => {
                const active = tab.id === activeId
                return (
                  <div
                    key={tab.id}
                    id={`live-panel-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`live-tab-${tab.id}`}
                    hidden={!active}
                  >
                    <motion.div
                      initial={false}
                      animate={active ? 'visible' : 'hidden'}
                      variants={panelMotion}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {tab.id === 'manager' ? <ManagerDemo /> : null}
                      {tab.id === 'radar' ? <LeadRadarDemo /> : null}
                      {tab.id === 'margin' ? <MarginDemo /> : null}
                    </motion.div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
