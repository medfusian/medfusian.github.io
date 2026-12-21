import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const STEPS = [
  {
    number: '01',
    title: 'Разбор задачи и фиксация этапов',
    description:
      'Обсуждаем процесс, фиксируем этапы, сроки и стоимость. Честная оценка без скрытых доплат.',
  },
  {
    number: '02',
    title: 'Сборка рабочего прототипа',
    description:
      'Собираю рабочий прототип на тестовом окружении и показываю его на ваших сценариях.',
  },
  {
    number: '03',
    title: 'Живая проверка',
    description:
      'Вы сами тестируете бота или систему до финальной оплаты и вносите правки.',
  },
  {
    number: '04',
    title: 'Подключение и поддержка',
    description:
      'Подключаю систему к вашему бизнесу, передаю доступы и сопровождаю после запуска.',
  },
] as const

export function Process() {
  return (
    <section id="process" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Этапы"
          title="Как строится работа"
          description="Четыре шага от первого сообщения до запущенной системы. На каждом этапе понятно, что уже сделано и что дальше."
        />

        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={0.06 * index}>
                <div className="relative border-t border-white/8 pt-5">
                  <span
                    className="absolute -top-px left-0 h-px w-10 bg-emerald-500"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs font-medium text-emerald-400">{step.number}</p>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-zinc-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
