function Speakers({ t }) {
  return (
    <section className="section section-dark">
      <div className="container">
        <h2>{t.title}</h2>
        <div className="speakers-grid">
          {t.list.map((speaker) => (
            <div key={speaker.name} className="speaker-card">
              <div className="avatar">{speaker.name.charAt(0)}</div>
              <h3>{speaker.name}</h3>
              <p className="speaker-role">{speaker.role}</p>
              <p className="speaker-bio">{speaker.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers
