import { tr } from '../i18n'
import type { Text } from '../i18n'

export type Project = {
  name: string
  cover: string
  shot?: string
  category: 'web' | 'bot'
  repo: string
  demo?: string
  tech: string[]
  description: Text
  details: Text
  features: Text[]
  status: Text
}

export const projects: Project[] = [
  {
    name: 'LOKZSO Business Bot',
    cover: 'studio.webp',
    category: 'bot',
    repo: './business-telegram-bot.zip',
    demo: '#demo',
    tech: ['Python', 'Aiogram 3', 'SQLite', 'aiosqlite', 'Docker'],
    description: tr(
      'Бот для записи в фотостудию. Клиент выбирает съёмку и время, а администратор подтверждает запись в Telegram.',
      'Фотостудияға жазылу боты. Клиент түсірілім түрі мен уақытын таңдайды, әкімші жазбаны Telegram-да растайды.',
      'A photo studio booking bot. Clients choose a shoot and time, and the administrator confirms the booking in Telegram.',
    ),
    details: tr(
      'Демонстрационный проект для малого бизнеса на примере вымышленной фотостудии. В боте есть два режима — для клиента и для администратора. Ниже на сайте можно пройти клиентский сценарий с тестовыми данными.',
      'Шағын бизнеске арналған жобаны ойдан шығарылған фотостудия мысалында көрсетемін. Ботта клиент пен әкімшіге арналған екі режим бар. Төменде клиенттің қадамдарын сынақ деректерімен орындап көруге болады.',
      'A demo for a fictional photo studio, built to show how small businesses can handle appointments. The bot has separate client and administrator tools. Try the client flow on this page with sample data.',
    ),
    features: [
      tr(
        'Запись, просмотр и отмена на русском и казахском языках.',
        'Орыс және қазақ тілдерінде жазылу, жазбаны көру және жою.',
        'Book, check or cancel appointments in Russian or Kazakh.',
      ),
      tr(
        'Управление ценами и расписанием с защитой от двойной записи.',
        'Баға мен кестені басқару, бір уақытқа екі рет жазылудан қорғау.',
        'Manage prices and schedules, with protection against double bookings.',
      ),
      tr(
        'Статистика, экспорт заявок в CSV и рассылки по подписке.',
        'Статистика, өтінімдерді CSV түрінде жүктеу және жазылушыларға хабарлама тарату.',
        'View statistics, export a CSV and message subscribers who opted in.',
      ),
    ],
    status: tr('Демопроект', 'Демо жоба', 'Demo project'),
  },
  {
    name: 'KIP & Electrician Simulator',
    cover: 'instruments.webp',
    shot: 'kip.webp',
    category: 'web',
    repo: 'https://github.com/lokzso/kip-simulator',
    demo: 'https://lokzso.github.io/kip-simulator/',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'localStorage'],
    description: {
      ru: 'Тренажёр для сборки электрических схем и работы с контрольно-измерительными приборами.',
      kk: 'Электр тізбектерін құрастыруға және бақылау-өлшеу аспаптарымен жұмыс істеуге арналған тренажер.',
      en: 'A simulator for building electrical circuits and practising with measuring instruments.',
    },
    details: {
      ru: 'В браузере можно собрать схему с нуля или открыть готовый пример. Пояснения к схемам помогают разобраться, как работает оборудование, где проводить измерения и как искать неисправности.',
      kk: 'Браузерде өз сұлбаңызды құрастыруға немесе дайын мысалды ашуға болады. Түсіндірмелер жабдықтың жұмысын түсінуге, өлшеу нүктелерін таңдауға және ақауды табуға көмектеседі.',
      en: 'Build a circuit from scratch in the browser or open an example. Each walkthrough explains how the equipment works, where to take measurements and how to trace common faults.',
    },
    features: [
      {
        ru: 'Перетаскивание компонентов, соединение клемм и сохранение схем в браузере.',
        kk: 'Компоненттерді жылжыту, қысқыштарды жалғау және сұлбаларды браузерде сақтау.',
        en: 'Drag components, connect terminals and save circuits in the browser.',
      },
      {
        ru: 'Виртуальный мультиметр и расчёты для токовой петли 4–20 мА.',
        kk: 'Виртуалды мультиметр және 4–20 мА ток ілмегіне арналған есептеулер.',
        en: 'Take virtual multimeter readings and calculate 4–20 mA loop values.',
      },
      {
        ru: 'Практические задания, экзамен и отслеживание прогресса.',
        kk: 'Практикалық тапсырмалар, емтихан және оқу барысын бақылау.',
        en: 'Complete practical exercises, take an exam and track progress.',
      },
    ],
    status: { ru: 'Демо доступно', kk: 'Демо қолжетімді', en: 'Live demo' },
  },
  {
    name: 'OmniConvert Bot',
    cover: 'files.webp',
    category: 'bot',
    repo: 'https://github.com/lokzso/omniconvert-bot',
    tech: ['Python', 'python-telegram-bot', 'Pillow', 'FFmpeg', 'LibreOffice', 'pypdf', 'Docker'],
    description: {
      ru: 'Telegram-бот для конвертации изображений, документов, аудио и видео прямо в чате.',
      kk: 'Чатта сурет, құжат, аудио және бейне пішімін өзгертуге арналған Telegram-бот.',
      en: 'A Telegram bot for converting images, documents, audio and video in chat.',
    },
    details: {
      ru: 'Бот определяет тип файла по расширению и предлагает подходящие форматы. Обработчики Telegram и очередь файлов отделены от модуля конвертации. Локально проверены примеры с изображениями, PDF и аудио. Запуск в Telegram не проверялся.',
      kk: 'Бот файл түрін кеңейтімі бойынша анықтап, қолайлы пішімдерді ұсынады. Telegram сұраулары мен файлдар кезегі бөлек өңделеді. Сурет, PDF және аудио мысалдары жергілікті ортада тексерілді. Бот Telegram ішінде сыналған жоқ.',
      en: 'The bot uses the file extension to suggest output formats. Telegram handlers and the file queue are separate from the conversion module. Local tests covered images, PDF and audio. The Telegram integration has not been tested live.',
    },
    features: [
      {
        ru: 'Пакетная конвертация нескольких файлов с выдачей результата в ZIP.',
        kk: 'Бірнеше файлды қатар өңдеп, нәтижені ZIP мұрағатына жинау.',
        en: 'Convert a batch of files and receive a ZIP archive.',
      },
      {
        ru: 'Объединение PDF и изображений в один документ, извлечение текста из PDF.',
        kk: 'PDF файлдары мен суреттерді бір құжатқа біріктіру, PDF-тен мәтін алу.',
        en: 'Merge PDFs and images into one document or extract text from a PDF.',
      },
      {
        ru: 'Настройка качества изображений, разрешения видео и битрейта.',
        kk: 'Сурет сапасын, бейне ажыратымдылығын және битрейтті реттеу.',
        en: 'Adjust image quality, video resolution and bitrate.',
      },
    ],
    status: {
      ru: 'Модуль проверен локально',
      kk: 'Модуль жергілікті ортада тексерілді',
      en: 'Module tested locally',
    },
  },
]
