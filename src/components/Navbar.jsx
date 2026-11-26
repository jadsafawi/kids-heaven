import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useCart()
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 font-bold transition ${
      isActive ? 'bg-sunny text-ink' : 'text-ink/70 hover:bg-white hover:text-ink'
    }`

  return (
    <>
      <div className="bg-ink py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm">
        🚚 Free delivery on orders over $50
        <span className="hidden sm:inline"> &nbsp;·&nbsp; Gift wrapping is always free</span>
      </div>
      <header
        className={`sticky top-0 z-40 transition-all ${
          scrolled ? 'bg-cream/90 shadow-sm backdrop-blur-md' : 'bg-cream'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              aria-label="Cart"
              className="relative grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm transition hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z" />
                <path d="M9 7V6a3 3 0 0 1 6 0v1" />
              </svg>
              {count > 0 && (
                <span className="pop absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-[11px] font-extrabold text-white">
                  {count}
                </span>
              )}
            </Link>
            <Link to="/shop" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Shop toys
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="pop border-t border-ink/5 bg-cream px-4 pb-5 lg:hidden">
            <ul className="flex flex-col gap-1 pt-3">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `block ${linkClass({ isActive })}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
