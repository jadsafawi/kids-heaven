import { Link } from 'react-router-dom'
import { categories, toys } from '../data/toys'
import ToyCard from '../components/ToyCard'
import SectionTitle from '../components/SectionTitle'

const perks = [
  { icon: '🛡️', title: 'Safety tested', text: 'Every toy meets EU and US safety standards before it reaches our shelves.', color: 'bg-mint/15' },
  { icon: '🎁', title: 'Free gift wrap', text: 'Pick your paper, add a note, and we wrap it like a present should be.', color: 'bg-berry/10' },
  { icon: '🚚', title: 'Fast delivery', text: 'Same-day delivery in Beirut for orders placed before 2 PM.', color: 'bg-sky/15' },
  { icon: '💛', title: 'Happy returns', text: 'Not the right toy? Swap it within 30 days, no questions asked.', color: 'bg-sunny/25' },
]

const reviews = [
  {
    name: 'Rana K.',
    role: 'Mom of two',
    text: 'The staff helped me choose the perfect gift for my nephew in five minutes. The wrapping was so pretty he did not want to open it!',
    avatar: '👩🏻',
  },
  {
    name: 'Karim S.',
    role: 'Dad of a 6 year old',
    text: 'We booked the birthday party room and it was the best afternoon. My son still talks about the treasure hunt.',
    avatar: '👨🏽',
  },
  {
    name: 'Maya H.',
    role: 'Teacher',
    text: 'I buy all the classroom puzzles and art supplies from here. Great quality and they always give a discount for schools.',
    avatar: '👩🏽‍🏫',
  },
]

export default function Home() {
  const featured = toys.filter((t) => t.badge).slice(0, 8)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sunny/30" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-2 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
              New winter collection just landed
            </span>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              Where every day is <span className="relative inline-block text-berry">
                playday
                <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full" fill="none" stroke="#ffc845" strokeWidth="6" strokeLinecap="round">
                  <path d="M3 9c40-6 80-8 194-4" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-ink/70">
              Kid's Heaven is packed with toys that spark imagination, from cuddly bears to rockets you build yourself. Hand-picked for every age and every kind of kid.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary text-lg">Explore toys →</Link>
              <Link to="/services" className="btn-ghost text-lg">Book a party</Link>
            </div>
            <div className="mt-10 flex gap-8">
              <div>
                <p className="font-display text-3xl font-bold">2,500+</p>
                <p className="text-sm font-semibold text-ink/55">toys in store</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">12k</p>
                <p className="text-sm font-semibold text-ink/55">happy families</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">4.9★</p>
                <p className="text-sm font-semibold text-ink/55">average rating</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-6 rounded-[3rem] bg-berry rotate-6" />
            <div className="absolute inset-6 grid place-items-center rounded-[3rem] bg-white shadow-xl -rotate-3">
              <span className="float text-[9rem] sm:text-[11rem]">🧸</span>
            </div>
            <div className="float-slow absolute -left-2 top-10 grid h-20 w-20 place-items-center rounded-3xl bg-sky text-4xl shadow-lg sm:h-24 sm:w-24 sm:text-5xl">🚀</div>
            <div className="float absolute -right-2 top-1/3 grid h-20 w-20 place-items-center rounded-3xl bg-sunny text-4xl shadow-lg sm:h-24 sm:w-24 sm:text-5xl">🎨</div>
            <div className="float-slow absolute bottom-4 left-10 grid h-20 w-20 place-items-center rounded-3xl bg-mint text-4xl shadow-lg sm:h-24 sm:w-24 sm:text-5xl">🧩</div>
            <div className="absolute bottom-10 right-4 rounded-2xl bg-white px-4 py-3 shadow-lg">
              <p className="text-xs font-bold text-ink/50">This week</p>
              <p className="font-display font-bold text-berry">Up to 25% off</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionTitle tag="Categories" title="Find the perfect toy" text="Browse by what makes your little one light up." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/shop?category=${c.id}`}
              className={`group flex flex-col items-center rounded-[2rem] ${c.color} px-4 py-8 text-center transition hover:-translate-y-1 hover:shadow-lg`}
            >
              <span className="text-5xl transition group-hover:scale-125">{c.emoji}</span>
              <span className="mt-3 font-display font-semibold">{c.name}</span>
              <span className="text-sm font-semibold text-ink/50">
                {toys.filter((t) => t.category === c.id).length} toys
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-extrabold uppercase tracking-widest text-berry">Popular right now</span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Toys kids are loving</h2>
          </div>
          <Link to="/shop" className="btn-ghost">See all toys</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((toy) => (
            <ToyCard key={toy.id} toy={toy} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-[3rem] bg-grape px-8 py-14 text-white sm:px-14">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-berry/40" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-extrabold">Birthday parties</span>
              <h2 className="mt-5 text-4xl font-bold sm:text-5xl">Throw the party they'll never forget</h2>
              <p className="mt-4 max-w-md text-white/80">
                Our play room, games host, cake table and a goodie bag for every guest. You bring the birthday kid, we handle the rest.
              </p>
              <Link to="/services" className="btn-yellow mt-8">See party packages</Link>
            </div>
            <div className="flex justify-center gap-4 text-6xl sm:text-7xl">
              <span className="float">🎈</span>
              <span className="float-slow">🎂</span>
              <span className="float">🎉</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionTitle tag="Why Kid's Heaven" title="Parents trust us, kids adore us" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <div key={p.title} className={`rounded-[2rem] ${p.color} p-7`}>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-3xl shadow-sm">{p.icon}</span>
              <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-ink/65">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionTitle tag="Reviews" title="What families are saying" />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className={`rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-ink/5 ${i === 1 ? 'md:-translate-y-4' : ''}`}
            >
              <p className="text-2xl text-sunny">★★★★★</p>
              <blockquote className="mt-4 text-ink/75">"{r.text}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-2xl">{r.avatar}</span>
                <span>
                  <span className="block font-bold">{r.name}</span>
                  <span className="text-sm text-ink/50">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
