import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="group flex items-center gap-2">
      <span className="wiggle grid h-11 w-11 place-items-center rounded-2xl bg-berry shadow-[0_4px_0_#d93a6c]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#ffc845">
          <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" />
        </svg>
      </span>
      <span className={`font-display text-2xl font-bold leading-none ${light ? 'text-white' : 'text-ink'}`}>
        Kid's <span className="text-berry">Heaven</span>
      </span>
    </Link>
  )
}
