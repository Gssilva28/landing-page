import { useEffect, useRef } from 'react'

function Lightbox({ photos, index, t, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  const photo = photos[index]

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    closeRef.current.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose, onPrev, onNext])

  return (
    <div className="modal-backdrop lightbox" onClick={onClose}>
      <div
        className="lightbox-content"
        role="dialog"
        aria-modal="true"
        aria-label={photo.caption}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t.close}
        >
          ×
        </button>
        <button
          type="button"
          className="lightbox-nav lightbox-prev"
          onClick={onPrev}
          aria-label={t.prev}
        >
          ‹
        </button>
        <figure>
          <img src={photo.full} alt={photo.caption} />
          <figcaption>
            {photo.caption}
            <span className="lightbox-count">
              {index + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
        <button
          type="button"
          className="lightbox-nav lightbox-next"
          onClick={onNext}
          aria-label={t.next}
        >
          ›
        </button>
      </div>
    </div>
  )
}

export default Lightbox
