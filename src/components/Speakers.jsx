import { useCallback, useState } from 'react'
import SocialLinks from './SocialLinks'
import SpeakerModal from './SpeakerModal'

// Para cada orador (na mesma ordem da lista), as posições das sessões do programa
const talkIndexes = [[0, 4], [1, 2], [3], [2]]

function Speakers({ t, sessions }) {
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section className="section section-dark reveal">
      <div className="container">
        <h2>{t.title}</h2>
        <div className="speakers-grid stagger">
          {t.list.map((speaker, index) => (
            <article key={speaker.name} className="speaker-card">
              <button
                type="button"
                className="speaker-main"
                onClick={() => setSelected(index)}
                aria-haspopup="dialog"
              >
                <span className="avatar">{speaker.name.charAt(0)}</span>
                <span className="speaker-name">{speaker.name}</span>
                <span className="speaker-role">{speaker.role}</span>
                <span className="speaker-bio">{speaker.bio}</span>
                <span className="speaker-more">{t.more}</span>
              </button>
              <SocialLinks name={speaker.name} />
            </article>
          ))}
        </div>
      </div>
      {selected !== null && (
        <SpeakerModal
          speaker={t.list[selected]}
          talks={talkIndexes[selected].map((i) => sessions[i])}
          t={t}
          onClose={closeModal}
        />
      )}
    </section>
  )
}

export default Speakers
