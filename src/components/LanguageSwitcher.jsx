function BrazilFlag() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#009c3b" />
      <polygon points="32,10 58,32 32,54 6,32" fill="#ffdf00" />
      <circle cx="32" cy="32" r="12" fill="#002776" />
    </svg>
  )
}

function UsaFlag() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <clipPath id="usa-clip">
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath="url(#usa-clip)">
        <rect width="64" height="64" fill="#fff" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} y={i * 14.2} width="64" height="7.1" fill="#b22234" />
        ))}
        <rect width="34" height="35" fill="#3c3b6e" />
        {[8, 17, 26].map((x) =>
          [8, 17, 26].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill="#fff" />
          )),
        )}
      </g>
    </svg>
  )
}

function SpainFlag() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <clipPath id="spain-clip">
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath="url(#spain-clip)">
        <rect width="64" height="64" fill="#aa151b" />
        <rect y="16" width="64" height="32" fill="#f1bf00" />
      </g>
    </svg>
  )
}

const languages = [
  { code: 'pt', name: 'Português', Flag: BrazilFlag },
  { code: 'en', name: 'English', Flag: UsaFlag },
  { code: 'es', name: 'Español', Flag: SpainFlag },
]

function LanguageSwitcher({ current, onChange, label }) {
  return (
    <div className="lang-switcher" role="group" aria-label={label}>
      {languages.map(({ code, name, Flag }) => (
        <button
          key={code}
          type="button"
          className={`lang-btn ${current === code ? 'active' : ''}`}
          onClick={() => onChange(code)}
          aria-label={name}
          aria-pressed={current === code}
          title={name}
        >
          <Flag />
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitcher
