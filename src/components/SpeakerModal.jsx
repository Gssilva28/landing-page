import { useEffect, useRef } from 'react'
import SocialLinks from './SocialLinks'

function SpeakerModal({ speaker, talks, t, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    closeRef.current.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="speaker-modal-name"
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
        <div className="modal-header">
          <div className="avatar">{speaker.name.charAt(0)}</div>
          <div>
            <h3 id="speaker-modal-name">{speaker.name}</h3>
            <p className="speaker-role">{speaker.role}</p>
          </div>
        </div>
        <p>{speaker.fullBio}</p>
        <h4>{t.talksTitle}</h4>
        <ul className="modal-talks">
          {talks.map((talk) => (
            <li key={talk.time}>
              <span className="timeline-time">{talk.time}</span>
              <span>{talk.title}</span>
            </li>
          ))}
        </ul>
        <SocialLinks name={speaker.name} />
      </div>
    </div>
  )
}

export default SpeakerModal
