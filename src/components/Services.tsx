import { Bot, Film, Radar, Workflow } from 'lucide-react'
import { GlowCard } from './ui/GlowCard'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const SERVICES = [
  {
    icon: Bot,
    title: 'ИИ-агенты для продаж',
    description: 'WhatsApp и Telegram, ответы 24/7, расчет стоимости, передача заявок в CRM.',
    points: ['WhatsApp', 'Telegram', 'CRM'],
  },
  {
    icon: Workflow,
    title: 'Автоматизация на n8n и API',
    description: 'Связка мессенджеров, таблиц, баз данных и нейросетей.',
    points: ['n8n', 'REST API', 'LLM'],
  },
  {
    icon: Radar,
    title: 'Парсеры, мониторинг и SaaS-боты',
    description: 'Сбор данных, контроль конкурентов, автообработка заказов.',
    points: ['Парсинг', 'Мониторинг цен', 'Автовыдача'],
  },
  {
    icon: Film,
    title: 'Контент-пайплайны и кастомные скрипты',
    description: 'Генерация видео, 3D-автоматизация, нестандартные инструменты.',
    points: ['Remotion', 'FFmpeg', 'CAD'],
  },
] as const

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Услуги"
          title="Направления работы"
          description="Беру задачу целиком: от логики и интеграций до запуска на вашем сервере."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={0.05 * index} className="h-full">
                <GlowCard className="h-full">
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-zinc-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold leading-snug text-zinc-50">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5 lg:mt-auto lg:pt-4">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlowCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
