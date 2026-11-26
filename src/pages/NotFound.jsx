import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="font-display text-8xl font-bold text-berry">404</p>
      <p className="float mt-4 text-7xl">🎈</p>
      <h1 className="mt-6 text-4xl font-bold">Oops, this page floated away</h1>
      <p className="mt-3 text-lg text-ink/65">The page you're looking for doesn't exist. Let's get you back to the fun.</p>
      <Link to="/" className="btn-primary mt-8">Take me home</Link>
    </div>
  )
}
