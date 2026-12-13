import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Github,
  Copy,
  Download,
  Mail,
  MessagesSquare,
  PanelsTopLeft,
  Send,
  SquareTerminal,
  Workflow,
  X,
} from 'lucide-react'
import { dictionary, labels, type Lang, type Text } from './i18n'
import { contacts } from './config/contacts'
import { complexity, extras, rushPercent, serviceIds, services, support } from './config/services'
import type { ServiceId } from './config/services'
import './orders.css'

const copy = {
  services: labels.services,
  note: {
    ru: 'Цены предварительные. Итоговую стоимость согласуем после обсуждения технического задания.',
    kk: 'Бағалар алдын ала көрсетілген. Нақты құнын техникалық тапсырманы талқылаған соң келісеміз.',
    en: 'Prices are estimates. We’ll agree on the final cost after discussing your project requirements.',
  },
  custom: { ru: 'По договорённости', kk: 'Келісім бойынша', en: 'By agreement' },
  calculate: { ru: 'Рассчитать стоимость', kk: 'Құнын есептеу', en: 'Estimate the cost' },
  calculator: { ru: 'Калькулятор стоимости', kk: 'Құн калькуляторы', en: 'Cost calculator' },
  type: { ru: 'Тип проекта', kk: 'Жоба түрі', en: 'Project type' },
  level: { ru: 'Сложность', kk: 'Күрделілігі', en: 'Complexity' },
  extras: { ru: 'Дополнительные функции', kk: 'Қосымша мүмкіндіктер', en: 'Additional features' },
  conditions: { ru: 'Сроки и поддержка', kk: 'Мерзім және қолдау', en: 'Timeline and support' },
  rush: { ru: 'Срочная разработка', kk: 'Шұғыл әзірлеу', en: 'Rush delivery' },
  development: { ru: 'Разработка', kk: 'Әзірлеу', en: 'Development' },
  total: { ru: 'Ориентировочная стоимость', kk: 'Болжамды құны', en: 'Estimated cost' },
  transfer: { ru: 'Заполнить заявку', kk: 'Өтінімді толтыру', en: 'Complete enquiry' },
  copy: { ru: 'Скопировать заявку', kk: 'Өтінімді көшіру', en: 'Copy enquiry' },
  copied: { ru: 'Заявка скопирована', kk: 'Өтінім көшірілді', en: 'Enquiry copied' },
  manual: {
    ru: 'Скопируйте текст вручную',
    kk: 'Мәтінді қолмен көшіріңіз',
    en: 'Copy the text manually',
  },
  yes: { ru: 'Да', kk: 'Иә', en: 'Yes' },
  no: { ru: 'Нет', kk: 'Жоқ', en: 'No' },
  contact: labels.contacts,
  unavailable: { ru: 'Нет контакта', kk: 'Әзірге көрсетілмеген', en: 'Not listed yet' },
  email: { ru: 'Электронная почта', kk: 'Электрондық пошта', en: 'Email' },
  resume: { ru: 'Скачать резюме', kk: 'Түйіндемені жүктеу', en: 'Download résumé' },
  form: dictionary.discuss,
  help: {
    ru: 'Скопируйте заявку и отправьте её мне в Telegram или по электронной почте. Форма ничего не отправляет.',
    kk: 'Өтінімді көшіріп, маған Telegram немесе электрондық пошта арқылы жіберіңіз. Бұл форма деректерді жібермейді.',
    en: 'Copy your enquiry and send it to me via Telegram or email. This form doesn’t send data.',
  },
  name: { ru: 'Ваше имя', kk: 'Атыңыз', en: 'Your name' },
  reply: { ru: 'Как с вами связаться', kk: 'Байланыс деректеріңіз', en: 'Your contact details' },
  replyHint: {
    ru: 'Телефон, почта или @ник',
    kk: 'Телефон, пошта немесе @ат',
    en: 'Phone, email or @username',
  },
  brief: { ru: 'Описание задачи', kk: 'Тапсырма сипаттамасы', en: 'Project description' },
  briefHint: {
    ru: 'Что нужно сделать и для кого?',
    kk: 'Не істеу керек және кім үшін?',
    en: 'What would you like to build, and who is it for?',
  },
  budget: { ru: 'Бюджет, ₸', kk: 'Бюджет, ₸', en: 'Budget, ₸' },
  deadline: { ru: 'Желаемый срок', kk: 'Қалаған мерзім', en: 'Preferred deadline' },
  optional: { ru: 'Необязательно', kk: 'Міндетті емес', en: 'Optional' },
  title: { ru: 'Заявка на разработку', kk: 'Әзірлеуге өтінім', en: 'Development enquiry' },
  detach: { ru: 'Убрать расчёт', kk: 'Есепті алып тастау', en: 'Remove estimate' },
  invalid: { ru: 'Заполните это поле', kk: 'Осы өрісті толтырыңыз', en: 'Fill in this field' },
} satisfies Record<string, Text>

type Props = { lang: Lang }
type Quote = {
  service: ServiceId
  level: number
  features: number[]
  rush: boolean
  maintenance: boolean
}

const initialQuote: Quote = {
  service: serviceIds[0],
  level: 0,
  features: [],
  rush: false,
  maintenance: false,
}
const icons = {
  bot: Bot,
  leads: MessagesSquare,
  site: PanelsTopLeft,
  app: AppWindow,
  automation: Workflow,
  ai: BrainCircuit,
  scripts: SquareTerminal,
}

type Draft = { service: ServiceId; quote?: Quote }
const DraftContext = createContext<{ draft: Draft; update: (draft: Draft) => void } | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [draft, update] = useState<Draft>({ service: initialQuote.service })
  return <DraftContext.Provider value={{ draft, update }}>{children}</DraftContext.Provider>
}

function useDraft() {
  const value = useContext(DraftContext)
  if (!value) throw new Error('OrderProvider is required')
  return value
}

const formatters = {
  ru: new Intl.NumberFormat('ru-KZ'),
  kk: new Intl.NumberFormat('ru-KZ'),
  en: new Intl.NumberFormat('en'),
}

function price(value: number | null, lang: Lang) {
  return value === null ? copy.custom[lang] : formatters[lang].format(value) + ' ₸'
}

function startingPrice(value: number | null, lang: Lang) {
  if (value === null) return copy.custom[lang]
  const amount = price(value, lang)
  return { ru: 'от ' + amount, kk: amount + '-ден бастап', en: 'from ' + amount }[lang]
}

function estimate(quote: Quote, lang: Lang) {
  const { service, level, features, rush, maintenance } = quote
  const { price: base, name } = services[service]
  const dev = base === null ? null : Math.round(base * complexity[level].factor)
  const selected = extras.filter((_, i) => features.includes(i))
  const subtotal = selected.reduce((total, item) => total + item.price, dev ?? 0)
  const surcharge = rush ? Math.round((subtotal * rushPercent) / 100) : 0
  const total = dev === null ? null : subtotal + surcharge + (maintenance ? support.price : 0)
  const lines: [string, string][] = [
    [copy.type[lang], name[lang]],
    [copy.level[lang], complexity[level].name[lang]],
    [copy.extras[lang], selected.map((item) => item.name[lang]).join(', ') || copy.no[lang]],
    [copy.rush[lang], rush ? copy.yes[lang] : copy.no[lang]],
    [support.name[lang], maintenance ? copy.yes[lang] : copy.no[lang]],
    [copy.total[lang], price(total, lang)],
  ]
  return { dev, selected, surcharge, total, lines }
}

function asText(lines: [string, string][]) {
  return lines.map(([label, value]) => label + ': ' + value).join('\n')
}

function ProjectSelect({
  lang,
  value,
  change,
}: Props & { value: ServiceId; change: (id: ServiceId) => void }) {
  return (
    <label className="order-field">
      {copy.type[lang]}
      <select value={value} onChange={(e) => change(e.target.value as ServiceId)}>
        {serviceIds.map((id) => (
          <option key={id} value={id}>
            {services[id].name[lang]}
          </option>
        ))}
      </select>
    </label>
  )
}

function CopyForm({
  lang,
  text,
  children,
  primary = false,
}: Props & { text: string; children: ReactNode; primary?: boolean }) {
  const [result, setResult] = useState<{ text: string; success: boolean }>()
  const manual = useRef<HTMLTextAreaElement>(null)
  const current = result?.text === text ? result : undefined

  useEffect(() => {
    if (!current) return
    if (!current.success) {
      manual.current?.select()
      return
    }
    const timer = window.setTimeout(() => setResult(undefined), 3000)
    return () => window.clearTimeout(timer)
  }, [current])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(text)
      setResult({ text, success: true })
    } catch {
      setResult({ text, success: false })
    }
  }

  return (
    <form className="order-form" onSubmit={submit}>
      {children}
      <button type="submit" className={primary ? 'btn primary' : 'btn'} aria-live="polite">
        {current?.success ? (
          <>
            <Check size={17} />
            {copy.copied[lang]}
          </>
        ) : (
          <>
            <Copy size={17} />
            {copy.copy[lang]}
          </>
        )}
      </button>
      {current && !current.success && (
        <label className="order-field">
          {copy.manual[lang]}
          <textarea ref={manual} readOnly rows={6} onFocus={(e) => e.currentTarget.select()} value={text} />
        </label>
      )}
    </form>
  )
}

function Toggle({
  value,
  change,
  label,
  cost,
}: {
  value: boolean
  change: (checked: boolean) => void
  label: string
  cost: string
}) {
  return (
    <label className="order-toggle">
      <input type="checkbox" checked={value} onChange={(e) => change(e.target.checked)} />
      <span>{label}</span>
      <span>+{cost}</span>
    </label>
  )
}

export function Services({ lang }: Props) {
  const [quote, setQuote] = useState(initialQuote)
  const { update } = useDraft()
  const patch = (changes: Partial<Quote>) => setQuote((old) => ({ ...old, ...changes }))
  const { dev, selected, surcharge, total, lines } = estimate(quote, lang)
  return (
    <>
      <section id="services" className="wrap block-section order-split">
        <div>
          <h2>{copy.services[lang]}</h2>
          <p className="order-note">{copy.note[lang]}</p>
          <a href="#calculator" className="btn order-shortcut">
            {copy.calculate[lang]} <ArrowDown size={16} />
          </a>
        </div>
        <div className="panel service-list">
          {serviceIds.map((id) => {
            const Icon = icons[id]
            return (
              <a key={id} href="#calculator" onClick={() => patch({ service: id })}>
                <Icon size={20} aria-hidden />
                <span>{services[id].name[lang]}</span>
                <span>{startingPrice(services[id].price, lang)}</span>
                <ArrowRight size={16} aria-hidden />
              </a>
            )
          })}
        </div>
      </section>
      <section id="calculator" className="wrap block-section">
        <h2>{copy.calculator[lang]}</h2>
        <div className="order-estimator panel">
          <div className="order-options">
            <ProjectSelect lang={lang} value={quote.service} change={(service) => patch({ service })} />
            <fieldset>
              <legend>{copy.level[lang]}</legend>
              <div className="order-levels">
                {complexity.map((item, index) => (
                  <label key={item.factor}>
                    <input
                      type="radio"
                      name="complexity"
                      checked={quote.level === index}
                      onChange={() => patch({ level: index })}
                    />
                    {item.name[lang]}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>{copy.extras[lang]}</legend>
              {extras.map((item, i) => (
                <Toggle
                  key={item.name.en}
                  label={item.name[lang]}
                  cost={price(item.price, lang)}
                  value={quote.features.includes(i)}
                  change={(checked) =>
                    patch({
                      features: checked ? [...quote.features, i] : quote.features.filter((n) => n !== i),
                    })
                  }
                />
              ))}
            </fieldset>
            <fieldset>
              <legend>{copy.conditions[lang]}</legend>
              <Toggle
                label={copy.rush[lang]}
                cost={rushPercent + '%'}
                value={quote.rush}
                change={(rush) => patch({ rush })}
              />
              <Toggle
                label={support.name[lang]}
                cost={price(support.price, lang)}
                value={quote.maintenance}
                change={(maintenance) => patch({ maintenance })}
              />
            </fieldset>
          </div>
          <div className="order-total">
            <div aria-live="polite" aria-atomic="true">
              {copy.total[lang]}
              <strong className={total === null ? 'custom-price' : undefined}>{price(total, lang)}</strong>
            </div>
            <dl>
              <div>
                <dt>{copy.development[lang]}</dt>
                <dd>{price(dev, lang)}</dd>
              </div>
              {selected.map((item) => (
                <div key={item.name.en}>
                  <dt>{item.name[lang]}</dt>
                  <dd>{price(item.price, lang)}</dd>
                </div>
              ))}
              {quote.rush && (
                <div>
                  <dt>{copy.rush[lang]}</dt>
                  <dd>{dev === null ? '+' + rushPercent + '%' : price(surcharge, lang)}</dd>
                </div>
              )}
              {quote.maintenance && (
                <div>
                  <dt>{support.name[lang]}</dt>
                  <dd>{price(support.price, lang)}</dd>
                </div>
              )}
            </dl>
            <p>{copy.note[lang]}</p>
            <CopyForm lang={lang} text={copy.title[lang] + '\n' + asText(lines)}>
              <a
                className="btn primary"
                href="#contacts"
                onClick={() => update({ service: quote.service, quote })}
              >
                {copy.transfer[lang]} <ArrowRight size={17} />
              </a>
            </CopyForm>
          </div>
        </div>
      </section>
    </>
  )
}

function Channels({ lang }: Props) {
  const channels = [
    {
      name: 'GitHub',
      Icon: Github,
      href: contacts.github,
      value: contacts.github.replace('https://github.com/', ''),
    },
    {
      name: 'Telegram',
      Icon: Send,
      href: contacts.telegram,
      value: contacts.telegram.replace('https://t.me/', '@'),
    },
    {
      name: copy.email[lang],
      Icon: Mail,
      value: contacts.email,
      href: contacts.email && 'mailto:' + contacts.email,
    },
  ]
  return (
    <div className="order-links">
      {channels.map(({ name, Icon, href, value }) =>
        href ? (
          <a
            key={name}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
          >
            <Icon size={19} />
            <span>
              {name}
              <span className="channel-value">{value}</span>
            </span>
            <ArrowUpRight size={16} />
          </a>
        ) : (
          <div key={name}>
            <Icon size={19} />
            {name}
            <small>{copy.unavailable[lang]}</small>
          </div>
        ),
      )}
      {contacts.resume && (
        <a href={import.meta.env.BASE_URL + contacts.resume} download>
          <Download size={19} />
          {copy.resume[lang]}
        </a>
      )}
    </div>
  )
}

export function Contacts({ lang }: Props) {
  const {
    draft: { service, quote },
    update,
  } = useDraft()
  const [fields, setFields] = useState({ name: '', reply: '', brief: '', budget: '', deadline: '' })
  const selected = quote && estimate(quote, lang)
  const lines: [string, string][] = [
    [copy.name[lang], fields.name.trim()],
    [copy.reply[lang], fields.reply.trim()],
    [copy.type[lang], services[service].name[lang]],
    [copy.brief[lang], fields.brief.trim()],
  ]
  if (fields.budget.trim()) lines.push([copy.budget[lang], fields.budget.trim()])
  if (fields.deadline.trim()) lines.push([copy.deadline[lang], fields.deadline.trim()])
  if (selected) lines.push(...selected.lines.slice(1))

  function bind(key: keyof typeof fields) {
    const required = key !== 'budget' && key !== 'deadline'
    return {
      value: fields[key],
      required,
      maxLength: key === 'brief' ? 4000 : 150,
      onInvalid: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (!e.currentTarget.value.trim()) e.currentTarget.setCustomValidity(copy.invalid[lang])
      },
      onChange: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.currentTarget.value
        e.currentTarget.setCustomValidity(required && !value.trim() ? copy.invalid[lang] : '')
        setFields((old) => ({ ...old, [key]: value }))
      },
    }
  }

  return (
    <section id="contacts" className="wrap block-section order-split">
      <div>
        <h2>{copy.contact[lang]}</h2>
        <Channels lang={lang} />
      </div>
      <div className="panel order-contact">
        <h3>{copy.form[lang]}</h3>
        <p className="order-note">{copy.help[lang]}</p>
        <CopyForm lang={lang} text={copy.title[lang] + '\n' + asText(lines)} primary>
          <div className="order-pair">
            <label className="order-field">
              {copy.name[lang]}
              <input autoComplete="name" {...bind('name')} />
            </label>
            <label className="order-field">
              {copy.reply[lang]}
              <input placeholder={copy.replyHint[lang]} {...bind('reply')} />
            </label>
          </div>
          <ProjectSelect lang={lang} value={service} change={(id) => update({ service: id })} />
          {selected && (
            <div className="order-attached">
              <span>
                {copy.total[lang]} · {price(selected.total, lang)}
              </span>
              <button
                type="button"
                onClick={() => update({ service })}
                aria-label={copy.detach[lang]}
                title={copy.detach[lang]}
              >
                <X size={17} />
              </button>
            </div>
          )}
          <label className="order-field">
            {copy.brief[lang]}
            <textarea rows={4} placeholder={copy.briefHint[lang]} {...bind('brief')} />
          </label>
          <div className="order-pair">
            <label className="order-field">
              {copy.budget[lang]}
              <input placeholder={copy.optional[lang]} {...bind('budget')} />
            </label>
            <label className="order-field">
              {copy.deadline[lang]}
              <input placeholder={copy.optional[lang]} {...bind('deadline')} />
            </label>
          </div>
        </CopyForm>
      </div>
    </section>
  )
}
