export default function ReviewStars({ rating = 0, count, size = 14 }) {
  return (
    <div className="stars" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={`star ${s <= Math.floor(rating) ? 'filled' : s - 0.5 <= rating ? 'half' : ''}`}
        >
          ★
        </span>
      ))}
      {count !== undefined && (
        <span className="stars-count">({count})</span>
      )}
    </div>
  )
}
