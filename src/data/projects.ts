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
      'Работа 24/7 без ручного участия: заказ от оплаты до выдачи проходит за пару секунд, сбои сессий видны в диагностике до обращения клиента.',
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
      'Фильтрует до 90% нерелевантных сообщений: в отдел продаж приходят только целевые заявки со скорингом и готовым черновиком ответа.',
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
      'Цены и маржа пересчитываются по расписанию, просадка прилетает алертом в Telegram, автоматические бэкапы SQLite защищают базу.',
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
      'Сбор и отбор моделей идут без ручного просмотра, отобранные позиции сразу превращаются в параметрические чертежи под производство.',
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
      'Ролик от исходника до публикации собирается одной командой: нарезка, субтитры, озвучка и рендер без ручного монтажа.',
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
      'Сценарии работают 24/7 без ручных действий, отчеты и дашборды обновляются сами, без ручных таблиц.',
    stack: ['n8n', 'Qlik Sense', 'SQL', 'REST API', 'Python'],
    wide: false,
    mockup: 'flow',
  },
]
