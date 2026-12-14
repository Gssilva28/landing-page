function SeatsBadge({ t, seatsLeft, capacity }) {
  const taken = capacity - seatsLeft
  const percentTaken = Math.round((taken / capacity) * 100)
  const isLow = seatsLeft <= capacity * 0.25

  let label = t.soldOut
  let content = t.soldOut
  if (seatsLeft > 0) {
    const text = seatsLeft === 1 ? t.one : t.other
    const [before, after] = text.split('{n}')
    label = text.replace('{n}', seatsLeft)
    content = (
      <>
        {before}
        <strong>{seatsLeft}</strong>
        {after}
      </>
    )
  }

  return (
    <div className={`seats ${isLow ? 'low' : ''}`}>
      <div className="seats-text">
        <span className="seats-dot" />
        <span>{content}</span>
      </div>
      <div
        className="seats-bar"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={capacity}
        aria-valuenow={taken}
      >
        <div className="seats-fill" style={{ width: `${percentTaken}%` }} />
      </div>
    </div>
  )
}

export default SeatsBadge
