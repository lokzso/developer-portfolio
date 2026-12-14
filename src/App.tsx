import { BusinessDemo } from './BusinessDemo'
import { useEffect, useState } from 'react'
import { languages, type Lang } from './i18n'
import { Header, Hero, Footer } from './Home'
import { Projects } from './Projects'
import { About, Process, FAQ } from './Info'
import { Services, Contacts, OrderProvider } from './Orders'

function initialLanguage(): Lang {
  try {
    return languages.find((lang) => lang === localStorage.lang) ?? 'ru'
  } catch {
    return 'ru'
  }
}

export function App({ saved = false }: { saved?: boolean }) {
  const [lang, setLang] = useState<Lang>(saved ? initialLanguage : 'ru')
  const [light, setLight] = useState(saved && document.documentElement.dataset.theme === 'light')
  useEffect(() => {
    const theme = light ? 'light' : 'dark'
    document.documentElement.lang = lang
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f5f4f7' : '#0e0d15')
    try {
      localStorage.theme = theme
      localStorage.lang = lang
    } catch {
      /* Private browsing */
    }
  }, [lang, light])
  return (
    <>
      <Header lang={lang} setLang={setLang} light={light} toggle={() => setLight(!light)} />
      <main>
        <Hero lang={lang} />
        <Projects lang={lang} />
        <BusinessDemo lang={lang} />
        <About lang={lang} />
        <OrderProvider>
          <Services lang={lang} />
          <Process lang={lang} />
          <FAQ lang={lang} />
          <Contacts lang={lang} />
        </OrderProvider>
      </main>
      <Footer lang={lang} />
    </>
  )
}
