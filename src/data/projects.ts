export type ProjectCategory = 'ai' | 'saas' | 'content'
export type FilterId = 'all' | ProjectCategory
export type MockupKind = 'orders' | 'radar' | 'spread' | 'cad' | 'media' | 'flow'

export const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'ai', label: 'ИИ и Боты' },
  { id: 'saas', label: 'SaaS и Парсеры' },
  { id: 'content', label: '3D и Контент' },
]

export type Project = {
  id: string
  category: ProjectCategory
  categoryLabel: string
  title: string
  summary: string
  result: string
  stack: string[]
  /** Широкая плитка в bento-сетке: текст слева, мокап справа */
  wide: boolean
  mockup: MockupKind
}

export const PROJECTS: Project[] = [
  {
    id: 'sales-saas',
    category: 'saas',
    categoryLabel: 'SaaS и Парсеры',
    title: 'SaaS-платформа автоматизации продаж и выдачи заказов',
    summary:
      'Telegram-бот и бэкенд для полного цикла обработки заказов без оператора: автовыдача, управление прокси-слотами, диагностика сессий и стабильная работа 24/7 на Linux VPS.',
    result:
      'Заказ проходит путь от оплаты до выдачи без человека. Сбои сессий видны в диагностике раньше, чем их заметит клиент.',
    stack: ['Python', 'aiogram', 'aiosqlite', 'Docker', 'VPS'],
    wide: true,
    mockup: 'orders',
  },
  {
    id: 'lead-radar',
    category: 'ai',
    categoryLabel: 'ИИ и Боты',
    title: 'ИИ-агент поиска и квалификации лидов (Lead-Radar)',
    summary:
      'Read-only мониторинг целевых Telegram-чатов и Threads. LLM-воркер отделяет реальных покупателей от шума по скорингу намерения и сразу готовит черновик ответа в личку.',
    result:
      'Отдел продаж получает только целевые сообщения со скорингом и готовым черновиком ответа. Шум до менеджеров не доходит.',
    stack: ['Python', 'Telethon', 'LLM API', 'Apify', 'Docker'],
    wide: false,
    mockup: 'radar',
  },
  {
    id: 'spread-radar',
    category: 'saas',
    categoryLabel: 'SaaS и Парсеры',
    title: 'Парсер поставщиков и контроль маржи (Spread-Radar)',
    summary:
      'Автоматический сбор цен конкурентов и поставщиков, расчет чистой маржинальности с учетом комиссий, автоматические бэкапы SQLite и мгновенные алерты в Telegram.',
    result:
      'Чистая маржа видна до закупки. Просадка цены или рост комиссии сразу прилетает алертом в Telegram, база восстанавливается из бэкапа без потери данных.',
    stack: ['Python', 'Async Parsing', 'SQLite', 'Docker Compose'],
    wide: false,
    mockup: 'spread',
  },
  {
    id: 'cad-radar',
    category: 'content',
    categoryLabel: '3D и Контент',
    title: 'ИИ-радар 3D-моделей и инженерное моделирование',
    summary:
      'Автоматизированный парсер международных площадок 3D-моделей с LLM-отбором по маржинальности, обучением на обратной связи и параметрическое 3D-проектирование кастомных изделий под производство.',
    result:
      'Поток моделей с площадок превращается в короткий список прибыльных позиций, а отобранные модели уходят в производство как параметрические чертежи.',
    stack: ['Python', 'curl_cffi', 'LLM API', 'CAD / 3D', 'Docker'],
    wide: true,
    mockup: 'cad',
  },
  {
    id: 'media-pipeline',
    category: 'content',
    categoryLabel: '3D и Контент',
    title: 'Автоматизированные видео- и медиа-конвейеры',
    summary:
      'Программная сборка, перевод, озвучка и рендер коротких роликов (2D/2.5D анимация, субтитры, TTS, публикация) через единый автоматический пайплайн.',
    result:
      'Ролик проходит путь от исходника до публикации без ручного монтажа: нарезка, субтитры, озвучка и рендер запускаются одной командой.',
    stack: ['Remotion', 'TypeScript', 'Python', 'FFmpeg', 'Whisper', 'TTS'],
    wide: true,
    mockup: 'media',
  },
  {
    id: 'n8n-bi',
    category: 'ai',
    categoryLabel: 'ИИ и Боты',
    title: 'Интеграции на n8n и BI-автоматизация отчетности',
    summary:
      'Связка мессенджеров, CRM, таблиц и нейросетей в единые сценарии, а также разработка аналитических дашбордов и автоматизация коммерческой отчетности.',
    result:
      'Данные из мессенджеров и CRM сами попадают в отчеты. Руководитель видит продажи и воронку в дашборде, а не в ручных таблицах.',
    stack: ['n8n', 'Qlik Sense', 'SQL', 'REST API', 'Python'],
    wide: false,
    mockup: 'flow',
  },
]
