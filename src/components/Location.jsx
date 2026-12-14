// Local de exemplo. Troque a consulta pelo endereço real do evento.
const MAP_QUERY = 'EPAM Systems, São Paulo, Brazil'

const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`
const openUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`

function Location({ t }) {
  return (
    <section className="section section-alt reveal">
      <div className="container narrow">
        <h2>{t.title}</h2>
        <p className="location-address">{t.address}</p>
        <p className="location-note">{t.note}</p>
        <div className="map-frame">
          <iframe
            src={embedUrl}
            title={t.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          className="map-link"
          href={openUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.openMap} →
        </a>
      </div>
    </section>
  )
}

export default Location
