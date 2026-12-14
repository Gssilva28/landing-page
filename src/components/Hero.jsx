import Countdown from './Countdown'

function Hero({ t }) {
  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="container hero-content">
        <p className="hero-tag">{t.tag}</p>
        <h1>
          {t.title} <span className="accent">{t.titleAccent}</span>
        </h1>
        <p className="hero-subtitle">{t.subtitle}</p>
        <div className="hero-details">
          <span>{t.date}</span>
          <span className="dot" />
          <span>{t.location}</span>
        </div>
        <Countdown t={t.countdown} />
        <button className="btn" onClick={scrollToRegistration}>
          {t.button}
        </button>
      </div>
    </section>
  )
}

export default Hero
