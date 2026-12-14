import { LinkedInIcon, TelegramIcon } from './icons'

function ShareButtons({ t }) {
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(t.text)

  const links = [
    {
      name: 'Telegram',
      href: `https://t.me/share/url?url=${url}&text=${text}`,
      Icon: TelegramIcon,
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      Icon: LinkedInIcon,
    },
  ]

  return (
    <div className="share">
      <p className="share-label">{t.label}</p>
      <div className="share-buttons">
        {links.map(({ name, href, Icon }) => (
          <a
            key={name}
            className="share-btn"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon />
            {name}
          </a>
        ))}
      </div>
    </div>
  )
}

export default ShareButtons
