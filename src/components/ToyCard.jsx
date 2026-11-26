import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Stars from './Stars'

export const badgeColors = {
  Bestseller: 'bg-sunny text-ink',
  New: 'bg-mint text-white',
  Hot: 'bg-berry text-white',
  Sale: 'bg-grape text-white',
}

export default function ToyCard({ toy }) {
  const { addToCart } = useCart()

  return (
    <div className="group flex flex-col overflow-hidden rounded-[2rem] bg-white p-3 shadow-sm ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <Link to={`/shop/${toy.id}`} className={`relative grid aspect-square place-items-center rounded-[1.6rem] ${toy.bg}`}>
        {toy.badge && (
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-extrabold ${badgeColors[toy.badge]}`}>
            {toy.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold">
          Age {toy.age}
        </span>
        <span className="text-7xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:text-8xl">
          {toy.emoji}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <Stars rating={toy.rating} reviews={toy.reviews} />
        <Link to={`/shop/${toy.id}`} className="mt-1 font-display text-lg font-semibold leading-snug hover:text-berry">
          {toy.name}
        </Link>
        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold">${toy.price.toFixed(2)}</span>
            {toy.oldPrice && <span className="text-sm text-ink/40 line-through">${toy.oldPrice.toFixed(2)}</span>}
          </div>
          <button
            onClick={() => addToCart(toy.id)}
            aria-label={`Add ${toy.name} to cart`}
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-xl font-bold text-white transition hover:rotate-90 hover:bg-berry"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}
