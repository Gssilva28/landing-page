import { useEffect, useState } from 'react'
import translations from './translations'
import LanguageSwitcher from './components/LanguageSwitcher'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import FAQ from './components/FAQ'
import Registration from './components/Registration'

const htmlLang = { pt: 'pt-BR', en: 'en', es: 'es' }

function getInitialLanguage() {
  const saved = localStorage.getItem('lang')
  if (saved && translations[saved]) return saved
  const browser = navigator.language.slice(0, 2)
  return translations[browser] ? browser : 'pt'
}

function App() {
  const [lang, setLang] = useState(getInitialLanguage)
  const t = translations[lang]

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = htmlLang[lang]
    document.title = t.pageTitle
  }, [lang, t])

  return (
    <>
      <LanguageSwitcher current={lang} onChange={setLang} label={t.languageLabel} />
      <Hero t={t.hero} />
      <About t={t.about} />
      <Program t={t.program} />
      <Speakers t={t.speakers} sessions={t.program.sessions} />
      <FAQ t={t.faq} />
      <Registration t={t.registration} />
    </>
  )
}

export default App
