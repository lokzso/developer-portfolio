import { GlassControl } from './GlassControl'
import { Resume } from './Resume'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUp,
  Play,
  Bot,
  PanelsTopLeft,
  Workflow,
  Sparkles,
  ChevronDown,
  Globe,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { animate } from 'motion/mini'
import { labels, languages, dictionary as d, tr, type Lang } from './i18n'
import { contacts } from './config/contacts'

const nav = ['projects', 'demo', 'about', 'services', 'calculator', 'contacts'] as const
const languageNames = { ru: 'Русский', kk: 'Қазақша', en: 'English' }
const brand = (
  <a className="brand" href="#top">
    <img width="37" height="31" src="./logo.svg" alt="" />
    LOKZSO
  </a>
)
export function Header({
  lang,
  setLang,
  light,
  toggle,
}: {
  lang: Lang
  setLang: (l: Lang) => void
  light: boolean
  toggle: () => void
}) {
  const [open, setOpen] = useState<'nav' | 'lang' | null>(null)
  const bar = useRef<HTMLElement>(null)
  const language = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function close(e: Event) {
      if (!bar.current?.contains(e.target as Node)) setOpen(null)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        ;(open === 'lang' ? language : menu).current?.focus()
        setOpen(null)
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return (
    <header
      ref={bar}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(null)
      }}
    >
      <div className="wrap flex items-center justify-between h-full">
        {brand}
        <nav className="wide-nav">
          {nav.map((key) => (
            <a key={key} href={'#' + key}>
              {labels[key][lang]}
            </a>
          ))}
        </nav>
        <div className="tools flex items-center">
          <a className="icon gh" href={contacts.github} aria-label="GitHub" target="_blank" rel="noreferrer">
            <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56v-2.18c-3.26.71-3.95-1.38-3.95-1.38-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.74 1.27 3.41.97.1-.76.41-1.27.75-1.56-2.6-.3-5.34-1.31-5.34-5.8 0-1.28.46-2.33 1.21-3.15-.12-.3-.52-1.49.12-3.1 0 0 .99-.31 3.22 1.2A11.2 11.2 0 0 1 12 6.23c.99 0 1.99.13 2.92.39 2.24-1.51 3.22-1.2 3.22-1.2.64 1.61.24 2.8.12 3.1.76.82 1.21 1.87 1.21 3.15 0 4.5-2.75 5.5-5.36 5.79.42.36.8 1.08.8 2.18v3.2c0 .31.22.68.81.56A11.7 11.7 0 0 0 12 .6Z" />
            </svg>
          </a>
          <span className="divider" />
          <div className="relative">
            <button
              className="language"
              ref={language}
              aria-label={d.language[lang]}
              aria-expanded={open === 'lang'}
              onClick={() => setOpen(open === 'lang' ? null : 'lang')}
            >
              <Globe size={17} />
              {lang === 'kk' ? 'KZ' : lang.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            {open === 'lang' && (
              <div className="dropdown panel">
                {languages.map((l) => (
                  <button
                    key={l}
                    lang={l}
                    aria-pressed={lang === l}
                    onClick={() => {
                      setLang(l)
                      setOpen(null)
                      language.current?.focus()
                    }}
                  >
                    {languageNames[l]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            className="icon theme"
            aria-label={d.theme[lang]}
            onClick={() => {
              toggle()
              setOpen(null)
            }}
          >
            {light ? <Moon size={19} /> : <Sun size={20} />}
          </button>
          <button
            ref={menu}
            className="icon burger"
            aria-label={d.menu[lang]}
            aria-expanded={open === 'nav'}
            onClick={() => setOpen(open === 'nav' ? null : 'nav')}
          >
            {open === 'nav' ? <X /> : <Menu />}
          </button>
        </div>
        {open === 'nav' && (
          <nav className="mobile-nav panel">
            {(Object.keys(labels) as (keyof typeof labels)[]).map((key) => (
              <a key={key} href={'#' + key}>
                {labels[key][lang]}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

function Laptop({ lang }: { lang: Lang }) {
  const [step, setStep] = useState(0)
  const hello = tr('Привет, мир!', 'Сәлем, әлем!', 'Hello, world!')[lang]
  const lines = ['hello.py', 'print("' + hello + '")', '> ' + hello]
  return (
    <button
      className={'terminal ' + (step ? 'running' : '')}
      title={d.terminal[lang]}
      aria-label={d.terminal[lang]}
      onClick={() => setStep((step + 1) % 3)}
    >
      <Play size={13} aria-hidden />
      <span aria-live="polite" key={step}>
        {lines[step]}
      </span>
    </button>
  )
}
export function Hero({ lang }: { lang: Lang }) {
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      animate(
        '.hero-copy',
        { transform: ['translateY(8px)', 'translateY(0)'], opacity: [0.82, 1] },
        { duration: 0.44, ease: 'easeOut' },
      )
  }, [])
  return (
    <>
      <section className="hero" id="top">
        <div className="scene">
          <picture>
            <source media="(max-width:760px)" srcSet="./loop-mobile.webp" />
            <img src="./loop.webp" fetchPriority="high" alt="" />
          </picture>
          <Laptop lang={lang} />
        </div>
        <div className="wrap hero-copy">
          <span className="available">
            <i />
            {d.status[lang]}
          </span>
          <h1>
            {d.title[lang]} <span>{d.subtitle[lang]}</span>
          </h1>
          <p>{d.bio[lang]}</p>
          <div className="actions flex flex-wrap">
            <a className="btn primary" href="#projects">
              {d.view[lang]}
              <ArrowDownRight size={18} />
            </a>
            <GlassControl>
              <a className="btn secondary" href="#contacts">
                <MessageCircle size={18} />
                {d.discuss[lang]}
              </a>
            </GlassControl>
          </div>
          <Resume lang={lang} />
        </div>
      </section>
      <ul className="specialties wrap">
        {(
          [
            [Bot, tr('Telegram-боты', 'Telegram-боттар', 'Telegram bots')],
            [PanelsTopLeft, tr('Веб-приложения', 'Веб-қосымшалар', 'Web applications')],
            [Workflow, tr('Автоматизация', 'Автоматтандыру', 'Automation')],
            [Sparkles, tr('Интеграция ИИ', 'ЖИ интеграциясы', 'AI integration')],
          ] as const
        ).map(([Glyph, name]) => {
          return (
            <li key={name.en}>
              <Glyph size={18} />
              {name[lang]}
            </li>
          )
        })}
      </ul>
    </>
  )
}
export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer>
      <div className="wrap flex items-center justify-between">
        {brand}
        <a className="flex items-center gap-2" href="#top">
          {d.toTop[lang]}
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
