/**
 * Данные для интерактивного блока "Как работают системы вживую".
 * Это демонстрационные сценарии, собранные на тех же связках, что и в реальных проектах.
 */

/* ---------- Вкладка 1: ИИ-менеджер ---------- */

export type CrmField =
  | 'name'
  | 'request'
  | 'params'
  | 'timing'
  | 'delivery'
  | 'budget'
  | 'measure'
  | 'status'

export const CRM_FIELDS: Array<{ key: CrmField; label: string }> = [
  { key: 'name', label: 'Имя' },
  { key: 'request', label: 'Запрос' },
  { key: 'params', label: 'Параметры' },
  { key: 'timing', label: 'Сроки' },
  { key: 'delivery', label: 'Доставка' },
  { key: 'budget', label: 'Бюджет' },
  { key: 'measure', label: 'Замер' },
  { key: 'status', label: 'Статус' },
]

export const LEAD_NAME = 'Анна К. (профиль WhatsApp)'

export type ReplyPart =
  | { kind: 'text'; text: string }
  | { kind: 'calc'; rows: Array<[string, string]>; total?: [string, string] }
  | { kind: 'slots'; options: string[] }

export type LeadStatus = { label: string; rank: number; tone: 'slate' | 'cold' | 'emerald' }

export type Scenario = {
  id: 'quote' | 'timing' | 'measure'
  question: string
  parts: ReplyPart[]
  fields: Array<{ field: Exclude<CrmField, 'name' | 'status'>; value: string }>
  status: LeadStatus
}

export const STATUS_NEW: LeadStatus = { label: 'Новый лид', rank: 0, tone: 'slate' }
export const STATUS_BOOKED: LeadStatus = { label: 'Замер назначен', rank: 3, tone: 'emerald' }
const STATUS_AWAITING: LeadStatus = { label: 'Ожидает выбора времени', rank: 2, tone: 'cold' }

export const GREETING: ReplyPart[] = [
  {
    kind: 'text',
    text: 'Здравствуйте! Я ИИ-менеджер. Рассчитаю кухню, подскажу сроки и запишу на замер. Выберите запрос ниже.',
  },
]

export const SCENARIOS: Scenario[] = [
  {
    id: 'quote',
    question: 'Нужен расчет кухни 3.2 метра',
    parts: [
      {
        kind: 'text',
        text: 'Считаю предварительно: кухня 3.2 м, фасады МДФ, столешница 38 мм.',
      },
      {
        kind: 'calc',
        rows: [
          ['Гарнитур, 3.2 п.м. × 60 000', '192 000 руб.'],
          ['Фурнитура и монтаж', '20 000 руб.'],
        ],
        total: ['Итого ориентир', '212 000 руб.'],
      },
      {
        kind: 'text',
        text: 'Точная смета после замера. Прислать 3 варианта планировки?',
      },
    ],
    fields: [
      { field: 'request', value: 'Кухня, расчет стоимости' },
      { field: 'params', value: '3.2 п.м. · МДФ · столешница 38 мм' },
      { field: 'budget', value: '212 000 руб. (предварительно)' },
    ],
    status: { label: 'Расчет отправлен', rank: 1, tone: 'cold' },
  },
  {
    id: 'timing',
    question: 'Какие сроки и доставка?',
    parts: [
      { kind: 'text', text: 'По срокам и доставке:' },
      {
        kind: 'calc',
        rows: [
          ['Изготовление', '21 рабочий день'],
          ['Доставка по Москве', '0 руб.'],
          ['Доставка по области', '1 500 руб.'],
          ['Монтаж', '1 день'],
        ],
      },
      {
        kind: 'text',
        text: 'Срок считается с момента согласования проекта. Монтаж входит в стоимость.',
      },
    ],
    fields: [
      { field: 'timing', value: '21 рабочий день' },
      { field: 'delivery', value: 'Москва - 0 руб., область - 1 500 руб.' },
    ],
    status: { label: 'Вопрос закрыт', rank: 1, tone: 'cold' },
  },
  {
    id: 'measure',
    question: 'Хочу записаться на замер',
    parts: [
      {
        kind: 'text',
        text: 'Анна, записал вас на бесплатный замер. Мастер приедет с образцами фасадов и столешниц, это займет 40 минут. Выберите удобное время:',
      },
      { kind: 'slots', options: ['Четверг, 10:00', 'Четверг, 14:00', 'Суббота, 12:00'] },
    ],
    fields: [{ field: 'measure', value: 'ожидает выбора времени' }],
    status: STATUS_AWAITING,
  },
]

/* ---------- Вкладка 2: ИИ-радар лидов ---------- */

export type LeadSignal = 'lead' | 'weak' | 'noise'

export type RadarMessage = {
  id: string
  source: string
  author: string
  time: string
  text: string
  score: number
  signal: LeadSignal
  reason: string
  draft?: string
}

export const RADAR_POOL: RadarMessage[] = [
  {
    id: 'm1',
    source: 'Telegram · «Кухни Москва»',
    author: '@anna_msk',
    time: '12:41',
    text: 'Всем привет! Ищу, кто делает кухни на заказ. Нужна кухня 3.2 метра, Москва, бюджет до 220 000 руб. Посоветуйте проверенных?',
    score: 9,
    signal: 'lead',
    reason: 'Прямой запрос исполнителя, указаны размер и бюджет',
    draft:
      'Здравствуйте! Делаем кухни на заказ. Кухня 3.2 м с фасадами МДФ и столешницей 38 мм выходит около 212 000 руб. вместе с монтажом. Можем прислать 3 планировки и бесплатно приехать на замер. Удобно обсудить детали?',
  },
  {
    id: 'm2',
    source: 'Telegram · «Мебель и ремонт»',
    author: '@igor_b',
    time: '12:44',
    text: 'Продам диван б/у, состояние хорошее, самовывоз. Писать в личку.',
    score: 2,
    signal: 'noise',
    reason: 'Продажа б/у вещи, запроса на услугу нет',
  },
  {
    id: 'm3',
    source: 'Telegram · «Автоматизация бизнеса»',
    author: '@dmitry_k',
    time: '12:47',
    text: 'Кто занимается автоматизацией? Нужно связать WhatsApp с CRM и настроить ответы клиентам, менеджеры не успевают отвечать.',
    score: 10,
    signal: 'lead',
    reason: 'Прямой запрос подрядчика, понятна боль и объем',
    draft:
      'Здравствуйте! Собираем такие связки под ключ: WhatsApp, CRM и ИИ-ответы 24/7 с передачей заявок менеджеру. Рабочий прототип показываем за 3-5 дней на вашем сценарии. Можем созвониться на 15 минут?',
  },
  {
    id: 'm4',
    source: 'Threads · @mila_home',
    author: '',
    time: '12:52',
    text: 'Кто-нибудь недавно заказывал кухню? Интересно, сколько сейчас выходит по деньгам.',
    score: 5,
    signal: 'weak',
    reason: 'Интерес к теме без запроса исполнителя, держим в наблюдении',
  },
  {
    id: 'm5',
    source: 'Telegram · «Чат предпринимателей»',
    author: '@sergey_v',
    time: '13:02',
    text: 'Посоветуйте бота для сбора заявок из чатов. Желательно с ИИ, чтобы отсеивал мусор. Готов оплатить настройку.',
    score: 8,
    signal: 'lead',
    reason: 'Запрос готового решения, есть готовность оплатить',
    draft:
      'Здравствуйте! У нас есть ИИ-радар: мониторит чаты, оценивает намерение и сразу готовит черновик ответа. Настраиваем под ваши площадки и показываем на реальных сообщениях. Прислать демо?',
  },
  {
    id: 'm6',
    source: 'Telegram · «Кухни Москва»',
    author: '@olga_s',
    time: '13:05',
    text: 'Всем доброго дня! Подскажите, где в Москве хороший магазин посуды?',
    score: 1,
    signal: 'noise',
    reason: 'Вопрос не по профилю, покупки нет',
  },
  {
    id: 'm7',
    source: 'Telegram · «E-commerce Россия»',
    author: '@artem_shop',
    time: '13:11',
    text: 'Нужен парсер цен поставщиков: 5 сайтов, обновление раз в час, выгрузка в таблицу. Кто возьмется?',
    score: 9,
    signal: 'lead',
    reason: 'Четкое ТЗ, есть объем и требования',
    draft:
      'Здравствуйте! Делаем парсеры поставщиков с расчетом маржи и алертами в Telegram. 5 сайтов с обновлением раз в час - задача на несколько дней. Покажем прототип на одном вашем сайте. Куда прислать?',
  },
  {
    id: 'm8',
    source: 'Telegram · «Мебель и ремонт»',
    author: '@pavel_r',
    time: '13:15',
    text: 'Ищу работу менеджера по продажам, опыт 3 года. Резюме в личку.',
    score: 2,
    signal: 'noise',
    reason: 'Поиск работы, не клиент',
  },
  {
    id: 'm9',
    source: 'Threads · @alex_motion',
    author: '',
    time: '13:20',
    text: 'Нужно автоматизировать выпуск коротких роликов: нарезка, субтитры, озвучка. Сейчас все руками, уходит полдня на ролик.',
    score: 8,
    signal: 'lead',
    reason: 'Запрос на услугу, понятная рутина и объем',
    draft:
      'Здравствуйте! Собираем медиа-конвейеры: нарезка, субтитры, озвучка и рендер идут одной командой. На выходе готовые вертикальные ролики. Покажем на вашем исходнике. Пришлете пример?',
  },
]

/* ---------- Вкладка 3: Мониторинг цен и маржи ---------- */

export type Supplier = { id: string; name: string; short: string; price: number; days: number; batch: string }

export const PRODUCT = {
  name: 'Фильтр для воды X-200',
  competitorPrice: 8900,
} as const

export const SUPPLIERS: Supplier[] = [
  { id: 'a', name: 'Поставщик А', short: 'А', price: 5200, days: 3, batch: 'от 10 шт.' },
  { id: 'b', name: 'Поставщик Б', short: 'Б', price: 4900, days: 7, batch: 'от 20 шт.' },
  { id: 'c', name: 'Поставщик В', short: 'В', price: 5600, days: 1, batch: 'от 5 шт.' },
]

export const FEES: Array<{ label: string; percent?: number; fixed?: number }> = [
  { label: 'Комиссия площадки', percent: 12 },
  { label: 'Реклама', percent: 5 },
  { label: 'Эквайринг', percent: 1.5 },
  { label: 'Логистика', fixed: 80 },
]

/** Порог чистой маржи, при котором уходит алерт */
export const TARGET_MARGIN = 15

export const MARKUP_MIN = 10
export const MARKUP_MAX = 100
export const MARKUP_DEFAULT = 70

export function calcMargin(cost: number, markup: number) {
  const price = Math.round(cost * (1 + markup / 100))
  const percentRate = FEES.reduce((sum, fee) => sum + (fee.percent ?? 0), 0) / 100
  const fixed = FEES.reduce((sum, fee) => sum + (fee.fixed ?? 0), 0)
  const fees = price * percentRate + fixed
  const net = price - cost - fees
  const margin = (net / price) * 100
  const targetPrice = Math.ceil((cost + fixed) / (1 - percentRate - TARGET_MARGIN / 100))

  return { price, fees, net, margin, targetPrice, percentRate, fixed }
}
