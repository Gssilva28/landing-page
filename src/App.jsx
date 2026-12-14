import { useEffect, useState } from 'react'
import translations from './translations'
import LanguageSwitcher from './components/LanguageSwitcher'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Location from './components/Location'
import Registration from './components/Registration'

const htmlLang = { pt: 'pt-BR', en: 'en', es: 'es' }

const SEAT_CAPACITY = 120
const SEATS_LEFT_AT_START = 23

function getInitialLanguage() {
  const saved = localStorage.getItem('lang')
  if (saved && translations[saved]) return saved
  const browser = navigator.language.slice(0, 2)
  return translations[browser] ? browser : 'pt'
}

function App() {
  const [lang, setLang] = useState(getInitialLanguage)
  const [seatsLeft, setSeatsLeft] = useState(SEATS_LEFT_AT_START)
  const t = translations[lang]

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = htmlLang[lang]
    document.title = t.pageTitle
  }, [lang, t])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <LanguageSwitcher current={lang} onChange={setLang} label={t.languageLabel} />
      <Hero t={t.hero} seatsLeft={seatsLeft} capacity={SEAT_CAPACITY} />
      <About t={t.about} />
      <Program t={t.program} />
      <Speakers t={t.speakers} sessions={t.program.sessions} />
      <Gallery t={t.gallery} />
      <FAQ t={t.faq} />
      <Location t={t.location} />
      <Registration
        t={t.registration}
        onRegistered={() => setSeatsLeft((n) => Math.max(0, n - 1))}
      />
    </>
  )
}

export default App
