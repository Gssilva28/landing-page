import { LinkedInIcon, XIcon } from './icons'

const socials = {
  linkedin: 'https://www.linkedin.com/',
  x: 'https://x.com/',
}

function SocialLinks({ name }) {
  return (
    <div className="speaker-social">
      <a
        href={socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`LinkedIn: ${name}`}
        title="LinkedIn"
      >
        <LinkedInIcon />
      </a>
      <a
        href={socials.x}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`X (Twitter): ${name}`}
        title="X (Twitter)"
      >
        <XIcon />
      </a>
    </div>
  )
}

export default SocialLinks
