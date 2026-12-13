import { useRef, useState } from 'react'
import { Download, Eye, ExternalLink, X } from 'lucide-react'
import { contacts } from './config/contacts'
import { dictionary, tr, type Lang } from './i18n'

const download = tr('Скачать резюме', 'Түйіндемені жүктеу', 'Download CV')
const preview = tr('Предпросмотр', 'Алдын ала қарау', 'Preview')
const title = tr('Резюме Даниила', 'Даниилдің түйіндемесі', 'Daniil’s CV')
const original = tr('Открыть PDF', 'PDF ашу', 'Open PDF')
const save = tr(
  'Если PDF открылся в браузере, выберите «Поделиться» → «Сохранить в Файлы» или нажмите значок скачивания.',
  'PDF браузерде ашылса, «Бөлісу» → «Файлдарға сақтау» тармағын таңдаңыз немесе жүктеу белгішесін басыңыз.',
  'If the PDF opens in your browser, choose Share → Save to Files or tap the download icon.',
)

export function Resume({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [load, setLoad] = useState(false)
  if (!contacts.resume) return null
  const pdf = './' + contacts.resume
  const file = (
    <a href={pdf} className="resume-download" download={contacts.resume}>
      <Download size={16} />
      {download[lang]}
    </a>
  )
  return (
    <div className="resume-actions">
      {file}
      <button
        type="button"
        aria-haspopup="dialog"
        className="resume-preview"
        onClick={() => {
          setLoad(true)
          dialog.current?.showModal()
        }}
      >
        <Eye size={16} />
        {preview[lang]}
      </button>
      <dialog
        className="panel resume-dialog"
        ref={dialog}
        aria-label={title[lang]}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div>
          <div className="resume-bar">
            {file}
            <a href={pdf} target="_blank" rel="noreferrer">
              {original[lang]}
              <ExternalLink size={14} />
            </a>
            <button
              type="button"
              className="icon"
              aria-label={dictionary.close[lang]}
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <p>{save[lang]}</p>
          {load && <img src={'./' + contacts.resumePreview} alt={title[lang]} width={1294} height={1830} />}
        </div>
      </dialog>
    </div>
  )
}
