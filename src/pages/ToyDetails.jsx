import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCategory, getToy, toys } from '../data/toys'
import { useCart } from '../context/CartContext'
import ToyCard, { badgeColors } from '../components/ToyCard'
import Stars from '../components/Stars'

export default function ToyPage() {
  const { id } = useParams()
  return <ToyDetails key={id} id={id} />
}

function ToyDetails({ id }) {
  const toy = getToy(id)
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('details')

  if (!toy) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-7xl">🔍</p>
        <h1 className="mt-6 text-4xl font-bold">We couldn't find that toy</h1>
        <p className="mt-3 text-ink/60">It might have been sold out or moved to another shelf.</p>
        <Link to="/shop" className="btn-primary mt-8">Back to the shop</Link>
      </div>
    )
  }

  const category = getCategory(toy.category)
  const related = toys.filter((t) => t.category === toy.category && t.id !== toy.id).slice(0, 4)
  const more = related.length < 4 ? toys.filter((t) => t.category !== toy.category).slice(0, 4 - related.length) : []
  const lowStock = toy.stock < 10

  const buyNow = () => {
    addToCart(toy.id, qty)
    navigate('/cart')
  }

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink/50">
          <Link to="/" className="hover:text-berry">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-berry">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${category.id}`} className="hover:text-berry">{category.name}</Link>
          <span>/</span>
          <span className="text-ink">{toy.name}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-2 lg:gap-16">
        <div className={`relative grid aspect-square place-items-center overflow-hidden rounded-[3rem] ${toy.bg}`}>
          <div className="absolute h-2/3 w-2/3 rounded-full bg-white/50" />
          {toy.badge && (
            <span className={`absolute left-6 top-6 rounded-full px-4 py-1.5 text-sm font-extrabold ${badgeColors[toy.badge]}`}>
              {toy.badge}
            </span>
          )}
          <span className="float relative text-[10rem] sm:text-[14rem]">{toy.emoji}</span>
        </div>

        <div className="flex flex-col">
          <span className="w-fit rounded-full bg-white px-4 py-1.5 text-sm font-bold shadow-sm">
            {category.emoji} {category.name}
          </span>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{toy.name}</h1>
          <div className="mt-3">
            <Stars rating={toy.rating} reviews={`${toy.reviews} reviews`} size="text-base" />
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-berry">${toy.price.toFixed(2)}</span>
            {toy.oldPrice && (
              <>
                <span className="text-xl text-ink/40 line-through">${toy.oldPrice.toFixed(2)}</span>
                <span className="rounded-full bg-mint/20 px-3 py-1 text-sm font-extrabold text-mint">
                  Save {Math.round((1 - toy.price / toy.oldPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          <p className="mt-6 text-lg text-ink/70">{toy.description}</p>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase text-ink/45">Age</p>
              <p className="font-display text-xl font-bold">{toy.age}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase text-ink/45">In stock</p>
              <p className={`font-display text-xl font-bold ${lowStock ? 'text-peach' : 'text-mint'}`}>{toy.stock}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase text-ink/45">Delivery</p>
              <p className="font-display text-xl font-bold">1-2 days</p>
            </div>
          </div>

          {lowStock && (
            <p className="mt-4 font-bold text-peach">Hurry, only {toy.stock} left on the shelf!</p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full bg-white p-1 shadow-sm">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="grid h-11 w-11 place-items-center rounded-full text-xl font-bold hover:bg-cream"
              >
                −
              </button>
              <span className="w-10 text-center font-display text-xl font-bold">{qty}</span>
              <button
                onClick={() => setQty(Math.min(toy.stock, qty + 1))}
                className="grid h-11 w-11 place-items-center rounded-full text-xl font-bold hover:bg-cream"
              >
                +
              </button>
            </div>
            <button onClick={() => addToCart(toy.id, qty)} className="btn-primary flex-1 sm:flex-none">
              Add to cart
            </button>
            <button onClick={buyNow} className="btn-yellow flex-1 sm:flex-none">
              Buy now
            </button>
          </div>

          <div className="mt-10">
            <div className="flex gap-2 border-b-2 border-ink/10">
              {['details', 'shipping'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`-mb-0.5 border-b-2 px-4 py-2 font-bold capitalize transition ${
                    tab === t ? 'border-berry text-berry' : 'border-transparent text-ink/50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {tab === 'details' ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {toy.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 font-semibold">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-xs text-white">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 space-y-2 text-ink/70">
                <p>Free delivery on orders over $50, otherwise a flat $4 fee.</p>
                <p>Same-day delivery in Beirut when you order before 2 PM.</p>
                <p>Free returns and exchanges within 30 days.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-bold">You might also like</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...related, ...more].map((t) => (
            <ToyCard key={t.id} toy={t} />
          ))}
        </div>
      </section>
    </>
  )
}
