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
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.69V21h-4V9.75z" />
        </svg>
      </a>
      <a
        href={socials.x}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`X (Twitter): ${name}`}
        title="X (Twitter)"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M5 4l14 16M19 4L5 20" />
        </svg>
      </a>
    </div>
  )
}

export default SocialLinks
