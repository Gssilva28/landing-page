import { useEffect, useState } from 'react'

const EVENT_DATE = new Date(2027, 3, 15, 9, 30, 0)

function getTimeLeft() {
  const diff = EVENT_DATE - new Date()
  if (diff <= 0) return null
  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

function Countdown({ t }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!timeLeft) {
    return <div className="countdown-started">{t.started}</div>
  }

  const units = ['days', 'hours', 'minutes', 'seconds']

  return (
    <div className="countdown" role="timer">
      {units.map((unit) => (
        <div key={unit} className="countdown-item">
          <span className="countdown-number">
            {String(timeLeft[unit]).padStart(2, '0')}
          </span>
          <span className="countdown-label">{t[unit]}</span>
        </div>
      ))}
    </div>
  )
}

export default Countdown
