function Hero({ t }) {
  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="container hero-content">
        <p className="hero-tag">{t.tag}</p>
        <h1>
          Future<span className="accent">Stack</span> Summit
        </h1>
        <p className="hero-subtitle">{t.subtitle}</p>
        <div className="hero-details">
          <span>{t.date}</span>
          <span className="dot" />
          <span>{t.location}</span>
        </div>
        <button className="btn" onClick={scrollToRegistration}>
          {t.button}
        </button>
      </div>
    </section>
  )
}

export default Hero
