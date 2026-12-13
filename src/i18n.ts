export const languages = ['ru', 'kk', 'en'] as const
export type Lang = (typeof languages)[number]
export type Text = Record<Lang, string>
export const tr = (ru: string, kk: string, en: string): Text => ({ ru, kk, en })
export const labels = {
  projects: tr('Проекты', 'Жобалар', 'Projects'),
  demo: tr('Демо бота', 'Бот демосы', 'Bot demo'),
  about: tr('Обо мне', 'Мен туралы', 'About'),
  services: tr('Услуги', 'Қызметтер', 'Services'),
  calculator: tr('Калькулятор', 'Калькулятор', 'Calculator'),
  contacts: tr('Контакты', 'Байланыс', 'Contact'),
  process: tr('Как я работаю', 'Жұмыс барысы', 'My process'),
  faq: tr('Частые вопросы', 'Жиі қойылатын сұрақтар', 'FAQ'),
}
export const dictionary = {
  status: tr('Открыт к сотрудничеству', 'Жаңа жобаларға дайынмын', 'Available for work'),
  title: tr('Разрабатываю', 'Цифрлық шешімдер', 'I build digital'),
  subtitle: tr('цифровые решения', 'әзірлеймін', 'solutions'),
  bio: tr(
    'Я Даниил, разработчик из Казахстана. Создаю Telegram‑ботов, веб-приложения и автоматизирую процессы с помощью ИИ.',
    'Мен Даниилмін, Қазақстаннан келген әзірлеушімін. Telegram-боттар мен веб-қосымшалар жасаймын, ЖИ көмегімен процестерді автоматтандырамын.',
    'I’m Daniil, a developer based in Kazakhstan. I build Telegram bots and web apps, and use AI to automate workflows.',
  ),
  view: tr('Посмотреть проекты', 'Жобаларды көру', 'View projects'),
  discuss: tr('Обсудить заказ', 'Тапсырысты талқылау', 'Discuss a project'),
  theme: tr('Сменить тему', 'Тақырыпты ауыстыру', 'Switch theme'),
  language: tr('Язык', 'Тіл', 'Language'),
  menu: tr('Меню', 'Мәзір', 'Menu'),
  close: tr('Закрыть', 'Жабу', 'Close'),
  toTop: tr('Наверх', 'Жоғары', 'Back to top'),
  terminal: tr('Запустить код на ноутбуке', 'Ноутбукте кодты іске қосу', 'Run code on the laptop'),
}
