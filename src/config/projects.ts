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
    name: 'KIP & Electrician Simulator',
    cover: 'electric.webp',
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
    cover: 'convert.webp',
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
  {
    name: 'TG Cinema',
    cover: 'movie.webp',
    shot: 'cinema.webp',
    category: 'bot',
    repo: 'https://github.com/lokzso/tg-cinema-full',
    tech: ['Python', 'FastAPI', 'aiogram', 'JavaScript', 'SQLAlchemy', 'SQLite', 'PostgreSQL', 'HLS.js'],
    description: {
      ru: 'Telegram Mini App с каталогом фильмов, сериалов и аниме, избранным и историей просмотра.',
      kk: 'Фильмдер, сериалдар мен аниме каталогы, таңдаулылар тізімі және көру тарихы бар Telegram Mini App.',
      en: 'A Telegram Mini App for browsing movies, TV series and anime, with favourites and viewing history.',
    },
    details: {
      ru: 'Бот открывает мини-приложение с поиском и плеером. Сервер на FastAPI объединяет результаты из локального каталога, AniList и, при наличии ключа, TMDB. Видеопотоки подключаются отдельно. Локально проверены поиск и избранное на демоданных.',
      kk: 'Бот іздеу мен ойнатқышы бар шағын қолданбаны ашады. FastAPI сервері жергілікті каталогтан, AniList-тен және кілт болғанда TMDB-ден деректер жинайды. Бейне көздері бөлек қосылады. Іздеу мен таңдаулылар жергілікті ортада демодеректермен тексерілді.',
      en: 'The bot opens a mini app with search and a player. A FastAPI backend combines the local catalogue with AniList and, when configured, TMDB. Video streams require separate sources. Search and favourites were tested locally with demo data.',
    },
    features: [
      {
        ru: 'Поиск по названию, карточки с описанием и списком серий.',
        kk: 'Атауы бойынша іздеу, сипаттамасы мен эпизодтар тізімі бар карточкалар.',
        en: 'Search by title and browse descriptions, seasons and episodes.',
      },
      {
        ru: 'Избранное и сохранение позиции для продолжения просмотра.',
        kk: 'Таңдаулыларға қосу және көруді тоқтаған жерден жалғастыру.',
        en: 'Save favourites and resume playback from the last position.',
      },
      {
        ru: 'Выбор источника, озвучки и качества из доступных вариантов.',
        kk: 'Қолжетімді бейне көзін, дыбыс жолын және сапаны таңдау.',
        en: 'Choose a source, audio track and quality when available.',
      },
    ],
    status: { ru: 'Локальное демо', kk: 'Жергілікті демо', en: 'Local demo' },
  },
]
