import type { Text } from '../i18n'

type Service = { name: Text; price: number | null }

// Базовые цены в тенге. null означает индивидуальную оценку.
export const services = {
  bot: { name: { ru: 'Telegram-боты', kk: 'Telegram-боттар', en: 'Telegram bots' }, price: 5000 },
  leads: {
    name: { ru: 'Боты для приёма заявок', kk: 'Өтінім қабылдайтын боттар', en: 'Lead capture bots' },
    price: 10000,
  },
  site: { name: { ru: 'Сайты-визитки', kk: 'Визитка сайттар', en: 'Single-page websites' }, price: 15000 },
  app: { name: { ru: 'Веб-приложения', kk: 'Веб-қосымшалар', en: 'Web applications' }, price: 20000 },
  automation: {
    name: { ru: 'Автоматизация процессов', kk: 'Процестерді автоматтандыру', en: 'Process automation' },
    price: 5000,
  },
  ai: {
    name: {
      ru: 'Интеграция искусственного интеллекта',
      kk: 'Жасанды интеллектіні біріктіру',
      en: 'AI integration',
    },
    price: null,
  },
  scripts: {
    name: { ru: 'Разработка программных скриптов', kk: 'Бағдарламалық скрипттер жазу', en: 'Custom scripts' },
    price: 3000,
  },
} satisfies Record<string, Service>

export type ServiceId = keyof typeof services
export const serviceIds = Object.keys(services) as ServiceId[]

// Предварительные параметры калькулятора. Множитель сложности действует на
// базовую цену, надбавка за срочность — на разработку вместе с доп. функциями.
export const complexity = [
  { name: { ru: 'Базовая', kk: 'Қарапайым', en: 'Basic' }, factor: 1 },
  { name: { ru: 'Средняя', kk: 'Орташа', en: 'Medium' }, factor: 1.5 },
  { name: { ru: 'Высокая', kk: 'Күрделі', en: 'Complex' }, factor: 2 },
]

export const extras = [
  { name: { ru: 'База данных', kk: 'Дерекқор', en: 'Database' }, price: 3000 },
  { name: { ru: 'Внешний API', kk: 'Сыртқы API', en: 'Third-party API' }, price: 5000 },
  { name: { ru: 'Панель управления', kk: 'Басқару тақтасы', en: 'Admin panel' }, price: 8000 },
]

export const rushPercent = 30
export const support = {
  name: {
    ru: 'Техподдержка на 30 дней',
    kk: '30 күндік техникалық қолдау',
    en: '30 days of technical support',
  },
  price: 3000,
}
