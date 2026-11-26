import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setJoined(true)
    setEmail('')
  }

  return (
    <footer className="relative mt-24 bg-ink text-white">
      <svg viewBox="0 0 1440 60" className="absolute -top-[59px] left-0 h-[60px] w-full text-ink" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 60V30c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v30z" />
      </svg>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-white/70">
            A family-run toy shop where every visit feels like a birthday. Hand-picked toys, happy kids, smiling parents.
          </p>
          <div className="flex gap-3">
            {['fb', 'ig', 'tt', 'yt'].map((s) => (
              <a key={s} href="#" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-sm font-extrabold uppercase transition hover:bg-berry">
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold text-sunny">Explore</h4>
          <ul className="space-y-2 text-white/75">
            <li><Link to="/shop" className="hover:text-white">All toys</Link></li>
            <li><Link to="/services" className="hover:text-white">Birthday parties</Link></li>
            <li><Link to="/services" className="hover:text-white">Gift wrapping</Link></li>
            <li><Link to="/about" className="hover:text-white">Our story</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold text-sunny">Visit the store</h4>
          <ul className="space-y-2 text-white/75">
            <li>Hamra Street, Beirut</li>
            <li>Mon - Sat: 9:00 - 21:00</li>
            <li>Sunday: 11:00 - 19:00</li>
            <li>03/810571</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold text-sunny">Join the fun club</h4>
          <p className="mb-4 text-white/70">New toys, birthday deals and play events straight to your inbox.</p>
          {joined ? (
            <p className="rounded-2xl bg-mint/20 px-4 py-3 font-bold text-mint">You're in! Check your inbox soon ✨</p>
          ) : (
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-full bg-white/10 px-4 py-2.5 text-white placeholder:text-white/40 outline-none focus:bg-white/15"
              />
              <button className="rounded-full bg-sunny px-4 font-extrabold text-ink transition hover:scale-105">Go</button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} Kid's Heaven. Made with lots of play.
      </div>
    </footer>
  )
}
