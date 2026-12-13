import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Bot,
  CalendarDays,
  Camera,
  CheckCheck,
  CircleCheck,
  Clock3,
  MousePointerClick,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'
import { tr, type Lang } from './i18n'
import './demo.css'

const services = [
  { name: tr('Портретная', 'Портреттік', 'Portrait'), price: 8000 },
  { name: tr('Семейная', 'Отбасылық', 'Family'), price: 15000 },
  { name: tr('Предметная', 'Заттық', 'Product'), price: 12000 },
]
const times = ['10:00', '14:00', '18:00']
const copy = {
  badge: tr('Интерактивная демонстрация', 'Интерактивті демо', 'Interactive demo'),
  title: tr('Запись через бота', 'Бот арқылы жазылу', 'Booking with a bot'),
  intro: tr(
    'Попробуйте записаться на съёмку в вымышленной фотостудии. Бот покажет цены и предложит свободное время прямо здесь, без Telegram.',
    'Ойдан шығарылған фотостудияға жазылып көріңіз. Бот баға мен бос уақытты осы бетте көрсетеді. Telegram қажет емес.',
    'Try booking a shoot at a fictional photo studio. The bot shows prices and available times right here, without Telegram.',
  ),
  privacy: tr(
    'Данные тестовые. Бот ничего не отправит и не попросит ваши контакты.',
    'Барлық дерек сынаққа арналған. Бот ештеңе жібермейді және жеке деректеріңізді сұрамайды.',
    'This uses sample data. No messages are sent and no personal details are needed.',
  ),
  studio: tr('Фотостудия · демо', 'Фотостудия · демо', 'Photo studio · demo'),
  reset: tr('Сбросить', 'Қайта бастау', 'Reset'),
  back: tr('Назад', 'Артқа', 'Back'),
  service: tr(
    'Здравствуйте! Какую съёмку вы хотите?',
    'Сәлеметсіз бе! Қандай фотосессияны қалайсыз?',
    'Hi! What kind of shoot would you like?',
  ),
  date: tr('Выберите день съёмки.', 'Фотосессия күнін таңдаңыз.', 'Select a date for your shoot.'),
  time: tr(
    'Выберите время по Казахстану (UTC+5).',
    'Қазақстан уақыты бойынша уақытты таңдаңыз (UTC+5).',
    'Choose a time in Kazakhstan (UTC+5).',
  ),
  review: tr('Проверим запись?', 'Жазбаңызды тексерейік пе?', 'Does this look right?'),
  confirm: tr('Оформить тестовую заявку', 'Сынақ өтінімін жасау', 'Create test booking'),
  result: tr('Тестовая заявка готова', 'Сынақ өтінімі дайын', 'Test booking created'),
  notice: tr(
    'Это демо. Время не забронировано.',
    'Бұл демо. Уақыт брондалған жоқ.',
    'This is a demo. No time has been reserved.',
  ),
  again: tr('Попробовать ещё раз', 'Қайталап көру', 'Try again'),
}

type Service = (typeof services)[number]
type Booking = {
  service?: Service
  day?: Date
  time?: string
  done?: boolean
}

export function BusinessDemo({ lang }: { lang: Lang }) {
  const [booking, setBooking] = useState<Booking>({})
  const { service, day, time, done } = booking
  const transcript = useRef<HTMLDivElement>(null)
  const hasInteracted = useRef(false)
  const t = (key: keyof typeof copy) => copy[key][lang]
  const locale = { ru: 'ru-KZ', kk: 'kk-KZ', en: 'en-GB' }[lang]
  const cost = (choice: Service) => choice.price.toLocaleString(locale) + ' ₸'
  const formatDay = (date: Date) =>
    date.toLocaleDateString(locale, {
      timeZone: 'Asia/Almaty',
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })

  function choose(next: Booking) {
    hasInteracted.current = true
    setBooking(next)
  }

  useEffect(() => {
    const chat = transcript.current
    if (!chat) return
    chat.scrollTop = chat.scrollHeight
    if (hasInteracted.current) {
      chat.querySelector<HTMLElement>('.demo-current')?.focus({ preventScroll: true })
      hasInteracted.current = false
    }
  }, [booking, lang])

  const messages = ['/start']
  if (service) messages.push(t('service'), service.name[lang] + ' · ' + cost(service))
  if (day) messages.push(t('date'), formatDay(day))
  if (time) messages.push(t('time'), time)
  if (done) messages.push(t('review'), t('confirm'))

  return (
    <section className="wrap block-section demo-section" id="demo" aria-labelledby="demo-title">
      <div>
        <span className="demo-badge">
          <MousePointerClick size={17} />
          {t('badge')}
        </span>
        <h2 id="demo-title">{t('title')}</h2>
        <p>{t('intro')}</p>
        <p className="demo-privacy">
          <ShieldCheck size={18} />
          {t('privacy')}
        </p>
      </div>
      <div className="panel demo-window">
        <div className="demo-header">
          <span className="demo-avatar">
            <Bot size={25} />
          </span>
          <div>
            <h3>LOKZSO Business Bot</h3>
            <span>{t('studio')}</span>
          </div>
          <button
            type="button"
            className="demo-reset"
            aria-label={t('reset')}
            title={t('reset')}
            onClick={() => choose({})}
          >
            <RotateCcw size={16} />
            <span>{t('reset')}</span>
          </button>
        </div>
        <div className="demo-log" ref={transcript} role="region" aria-labelledby="demo-title" tabIndex={0}>
          {messages.map((message, i) => (
            <div key={i} className={i % 2 === 0 ? 'demo-reply' : 'demo-bubble'}>
              {message}
              {i % 2 === 0 && <CheckCheck size={16} aria-hidden />}
            </div>
          ))}
          <div className="demo-turn" key={messages.length}>
            <div className="demo-bubble demo-current" tabIndex={-1}>
              {!service ? (
                t('service')
              ) : !day ? (
                t('date')
              ) : !time ? (
                t('time')
              ) : (
                <>
                  {done ? (
                    <strong className="demo-result">
                      <CircleCheck size={18} />
                      {t('result')}
                    </strong>
                  ) : (
                    t('review')
                  )}
                  <div className="demo-receipt">
                    <span>
                      <Camera size={16} /> {service.name[lang]} · {cost(service)}
                    </span>
                    <span>
                      <CalendarDays size={16} /> {formatDay(day)} · {time} (UTC+5)
                    </span>
                  </div>
                  {done && <p>{t('notice')}</p>}
                </>
              )}
            </div>
            <div className="demo-keys">
              {!service ? (
                services.map((choice) => (
                  <button
                    key={choice.name.en}
                    className="demo-service"
                    onClick={() => choose({ service: choice })}
                  >
                    {choice.name[lang]}
                    <span>{cost(choice)}</span>
                  </button>
                ))
              ) : !day ? (
                [1, 2, 3].map((offset) => {
                  const date = new Date(Date.now() + offset * 86_400_000)
                  return (
                    <button key={offset} className="demo-date" onClick={() => choose({ service, day: date })}>
                      <CalendarDays size={16} />
                      {formatDay(date)}
                    </button>
                  )
                })
              ) : !time ? (
                times.map((slot) => (
                  <button
                    key={slot}
                    className="demo-time"
                    onClick={() => choose({ service, day, time: slot })}
                  >
                    <Clock3 size={16} />
                    {slot}
                  </button>
                ))
              ) : done ? (
                <button className="demo-again" onClick={() => choose({})}>
                  <RotateCcw size={16} />
                  {t('again')}
                </button>
              ) : (
                <button className="demo-confirm" onClick={() => choose({ ...booking, done: true })}>
                  {t('confirm')}
                </button>
              )}
              {service && !done && (
                <button
                  className="demo-back"
                  onClick={() => choose(time ? { service, day } : day ? { service } : {})}
                >
                  <ArrowLeft size={15} />
                  {t('back')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
