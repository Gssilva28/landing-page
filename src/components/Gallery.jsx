import { useCallback, useState } from 'react'
import Lightbox from './Lightbox'

// Fotos de exemplo (picsum.photos). Troque as sementes por fotos reais depois.
const seeds = ['gpo-1', 'gpo-2', 'gpo-3', 'gpo-4', 'gpo-5', 'gpo-6']

function Gallery({ t }) {
  const [current, setCurrent] = useState(null)

  const photos = t.photos.map((caption, i) => ({
    caption,
    thumb: `https://picsum.photos/seed/${seeds[i]}/600/450`,
    full: `https://picsum.photos/seed/${seeds[i]}/1400/1050`,
  }))

  const close = useCallback(() => setCurrent(null), [])
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + seeds.length) % seeds.length),
    [],
  )
  const next = useCallback(() => setCurrent((i) => (i + 1) % seeds.length), [])

  return (
    <section className="section section-alt reveal">
      <div className="container">
        <h2>{t.title}</h2>
        <p className="section-subtitle">{t.subtitle}</p>
        <div className="gallery-grid stagger">
          {photos.map((photo, index) => (
            <button
              key={photo.thumb}
              type="button"
              className="gallery-item"
              onClick={() => setCurrent(index)}
              aria-haspopup="dialog"
            >
              <img
                src={photo.thumb}
                alt={photo.caption}
                width="600"
                height="450"
                loading="lazy"
              />
              <span className="gallery-caption">{photo.caption}</span>
            </button>
          ))}
        </div>
      </div>
      {current !== null && (
        <Lightbox
          photos={photos}
          index={current}
          t={t}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </section>
  )
}

export default Gallery
