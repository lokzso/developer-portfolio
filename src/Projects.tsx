import { useState, useRef, useLayoutEffect, useEffect, type ReactNode } from 'react'
import { ArrowUpRight, Check, ExternalLink, Github, Play, FileArchive, ZoomIn, X } from 'lucide-react'
import { animate } from 'motion/mini'
import { dictionary, labels, tr, type Lang } from './i18n'
import { projects, type Project } from './config/projects'

const filters = {
  all: tr('Все', 'Барлығы', 'All'),
  web: tr('Веб-приложения', 'Веб-қосымшалар', 'Web apps'),
  bot: tr('Telegram-боты', 'Telegram-боттар', 'Telegram bots'),
}
const more = tr('Подробнее', 'Толығырақ', 'Details')
const demo = tr('Открыть демо', 'Демоны ашу', 'Open demo')
const shot = tr('Снимок интерфейса', 'Интерфейс суреті', 'Interface screenshot')
const features = tr('Возможности', 'Мүмкіндіктер', 'Features')

function Modal({
  lang,
  close,
  name,
  children,
  large = false,
}: {
  lang: Lang
  close: () => void
  name: string
  children: ReactNode
  large?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={name}
      className={large ? 'lightbox' : 'project-dialog panel'}
      onCancel={(event) => {
        event.stopPropagation()
        event.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <button className="icon dismiss" aria-label={dictionary.close[lang]} onClick={close}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
function Tech({ tech }: { tech: string[] }) {
  return (
    <ul className="tags flex flex-wrap gap-2">
      {tech.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}
function Links({ project: p, lang, close }: { project: Project; lang: Lang; close?: () => void }) {
  const inline = p.demo?.startsWith('#')
  const download = p.repo.endsWith('.zip')
  const sourceLabel = download ? tr('Код ZIP', 'Код ZIP', 'Source ZIP')[lang] : 'GitHub'
  return (
    <>
      <a
        className="project-link"
        href={p.repo}
        download={download || undefined}
        target={download ? undefined : '_blank'}
        rel="noreferrer"
        aria-label={p.name + ' ' + sourceLabel}
      >
        {download ? <FileArchive size={16} /> : <Github size={16} />}
        {sourceLabel}
      </a>
      {p.demo && (
        <a
          className={inline ? 'project-link try-demo' : 'project-link'}
          href={p.demo}
          onClick={inline ? close : undefined}
          target={inline ? undefined : '_blank'}
          rel="noreferrer"
          aria-label={demo[lang] + ' ' + p.name}
        >
          {inline ? <Play size={15} /> : <ExternalLink size={16} />}
          {demo[lang]}
        </a>
      )}
    </>
  )
}
function Details({ project: p, lang, close }: { project: Project; lang: Lang; close: () => void }) {
  const [full, setFull] = useState(false)
  return (
    <Modal name={p.name} lang={lang} close={close}>
      <div className="details">
        <span className="category">
          {filters[p.category][lang]} · {p.status[lang]}
        </span>
        <h3>{p.name}</h3>
        <p>{p.details[lang]}</p>
        <h4>{features[lang]}</h4>
        <ul>
          {p.features.map((f) => (
            <li key={f.en} className="feature">
              <Check size={17} />
              {f[lang]}
            </li>
          ))}
        </ul>
        <Tech tech={p.tech} />
        {p.shot && (
          <button className="screenshot" onClick={() => setFull(true)}>
            <img alt={shot[lang] + ' • ' + p.name} src={'./' + p.shot} />
            <span>
              <ZoomIn size={17} />
              {shot[lang]}
            </span>
          </button>
        )}
        <div className="flex flex-wrap gap-6">
          <Links project={p} lang={lang} close={close} />
        </div>
      </div>
      {full && (
        <Modal name={shot[lang]} large lang={lang} close={() => setFull(false)}>
          <img src={'./' + p.shot} alt={p.name} />
        </Modal>
      )}
    </Modal>
  )
}

export function Projects({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<keyof typeof filters>('all')
  const [project, select] = useState<Project>()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        animate(
          e.target,
          { opacity: [0.5, 1], transform: ['translateY(10px)', 'translateY(0)'] },
          { duration: 0.32 },
        )
        observer.unobserve(e.target)
      }),
    )
    document.querySelectorAll('.project').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [filter])
  return (
    <section id="projects" className="wrap block-section">
      <div className="section-head">
        <h2>{labels.projects[lang]}</h2>
        <div className="filters flex gap-2">
          {(Object.keys(filters) as (keyof typeof filters)[]).map((f) => (
            <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {filters[f][lang]}
              <span className="filter-count">
                {projects.filter((p) => f === 'all' || p.category === f).length}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => filter === 'all' || p.category === filter)
          .map((p) => (
            <article key={p.name} className="project panel">
              <div className="cover">
                <img src={'./' + p.cover} alt="" loading="lazy" />
              </div>
              <div className="project-body">
                <div className="category">
                  {filters[p.category][lang]} <span>· {p.status[lang]}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.description[lang]}</p>
                <Tech tech={p.tech.slice(0, 3)} />
                <div className="card-foot">
                  <button className="more" aria-label={more[lang] + ' • ' + p.name} onClick={() => select(p)}>
                    {more[lang]}
                    <ArrowUpRight size={18} />
                  </button>
                  <Links lang={lang} project={p} />
                </div>
              </div>
            </article>
          ))}
      </div>
      {project && <Details project={project} lang={lang} close={() => select(undefined)} />}
    </section>
  )
}
