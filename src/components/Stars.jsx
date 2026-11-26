export default function Stars({ rating, reviews, size = 'text-sm' }) {
  const full = Math.round(rating)

  return (
    <div className={`flex items-center gap-1 ${size}`}>
      <span className="tracking-tight text-sunny">
        {'★'.repeat(full)}
        <span className="text-ink/15">{'★'.repeat(5 - full)}</span>
      </span>
      <span className="font-bold text-ink/50">
        {rating} {reviews !== undefined && `(${reviews})`}
      </span>
    </div>
  )
}
