/**
 * Единая точка с контактами.
 * Меняешь значения здесь, и они обновляются во всех кнопках, ссылках и футере.
 */
export const CONTACTS = {
  telegram: {
    url: 'https://t.me/medfusian',
    handle: '@medfusian',
    label: 'Написать в Telegram',
  },
  whatsapp: {
    url: 'https://wa.me/375295267514',
    phone: '+375295267514',
    label: 'Написать в WhatsApp',
  },
} as const

export const SITE = {
  name: 'Vlad.dev',
  owner: 'Влад',
  role: 'разработчик ИИ-систем, SaaS и автоматизации',
  url: 'https://medfusian.github.io/',
} as const
