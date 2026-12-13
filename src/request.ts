import { contacts } from './config/contacts'

// URL-encode each parameter separately. Mail clients expect CRLF line endings (RFC 6068).
export function draftLinks(text: string, subject: string) {
  const encode = (value: string) => encodeURIComponent(value.replace(/\p{Surrogate}/gu, '�'))
  const message = text.replace(/\r\n?/g, '\n')
  const body = encode(message.replace(/\n/g, '\r\n'))
  return {
    telegram: contacts.telegram && contacts.telegram + '?text=' + encode(message),
    email: contacts.email && 'mailto:' + contacts.email + '?subject=' + encode(subject) + '&body=' + body,
  }
}

// Generate the URL only after explicit submission and never persist it in the page.
export function openDraft(url: string, newTab: boolean) {
  if (!url) return
  const link = document.createElement('a')
  link.href = url
  link.rel = 'noopener noreferrer'
  if (newTab) link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export function downloadRequest(text: string) {
  const file = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'lokzso-request.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}
