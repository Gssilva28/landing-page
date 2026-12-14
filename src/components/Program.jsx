function Program({ t }) {
  return (
    <section className="section section-alt">
      <div className="container narrow">
        <h2>{t.title}</h2>
        <ul className="timeline">
          {t.sessions.map((session) => (
            <li key={session.time} className="timeline-item">
              <span className="timeline-time">{session.time}</span>
              <span className="timeline-title">{session.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Program
