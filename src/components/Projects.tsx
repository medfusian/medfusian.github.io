import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck } from 'lucide-react'
import { FILTERS, PROJECTS, type FilterId, type Project } from '../data/projects'
import { cn } from '../lib/utils'
import { GlowCard } from './ui/GlowCard'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { ProjectMockup } from './ProjectMockup'

export function Projects() {
  const [filter, setFilter] = useState<FilterId>('all')
  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category === filter)

  const countBy = (id: FilterId) =>
    id === 'all' ? PROJECTS.length : PROJECTS.filter((item) => item.category === id).length

  return (
    <section id="cases" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Кейсы"
            title="Реализованные проекты"
            description="Шесть систем, которые работают в продакшене: от ИИ-агентов и парсеров до медиа-конвейеров."
            className="lg:max-w-xl"
          />

          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Фильтр проектов"
              className="flex flex-wrap gap-1.5 lg:justify-end"
            >
              {FILTERS.map((item) => {
                const active = item.id === filter
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      'relative min-h-9 rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:text-sm',
                      active ? 'text-zinc-50' : 'text-muted hover:text-zinc-300',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cases-filter-indicator"
                        className="absolute inset-0 rounded-lg border border-white/12 bg-white/[0.06]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">
                      {item.label}
                      <span className="ml-1.5 font-mono text-[11px] text-muted">
                        {countBy(item.id)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-12"
          >
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} filtered={filter !== 'all'} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function ProjectCard({ project, filtered }: { project: Project; filtered: boolean }) {
  const span = filtered ? 'lg:col-span-6' : project.wide ? 'lg:col-span-7' : 'lg:col-span-5'
  const sideBySide = project.wide && !filtered

  return (
    <GlowCard className={cn('h-full', span)}>
      <article
        className={cn(
          'flex h-full flex-col gap-5 p-5 sm:p-6',
          sideBySide && 'xl:grid xl:grid-cols-12 xl:items-stretch xl:gap-6',
        )}
      >
        <div className={cn('flex h-full flex-col', sideBySide && 'xl:col-span-6')}>
          <p className="eyebrow text-muted">{project.categoryLabel}</p>
          <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-50 sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

          <div className="mt-4 flex gap-2.5 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.06] p-3">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <p className="text-xs leading-relaxed text-zinc-300">
              <span className="font-medium text-emerald-300">Результат. </span>
              {project.result}
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5 lg:mt-auto lg:pt-4">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className={cn('order-first', sideBySide && 'xl:order-none xl:col-span-6')}>
          <ProjectMockup kind={project.mockup} />
        </div>
      </article>
    </GlowCard>
  )
}
