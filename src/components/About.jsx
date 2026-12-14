function About({ t }) {
  return (
    <section className="section section-dark reveal">
      <div className="container narrow">
        <h2>{t.title}</h2>
        {t.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  )
}

export default About
