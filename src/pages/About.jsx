import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'

const values = [
  { icon: '🌱', title: 'Play that lasts', text: 'We choose toys that are built to be passed down, not thrown away after a week.' },
  { icon: '🧠', title: 'Learning through fun', text: 'Puzzles, building sets and art supplies that grow skills without feeling like homework.' },
  { icon: '🤝', title: 'Local and friendly', text: 'We know many of our customers by name and their kids by their favourite toy.' },
]

const timeline = [
  { year: '2012', text: 'Kid\'s Heaven opens as a tiny shop with two shelves and one very big teddy bear.' },
  { year: '2016', text: 'We move to a bigger store on Hamra Street and open our first party room.' },
  { year: '2020', text: 'Online orders and same-day delivery start, so families can shop from home.' },
  { year: '2024', text: 'Weekend workshops launch and the Toy Doctor starts fixing broken favourites.' },
  { year: 'Today', text: 'Over 2,500 toys, 12,000 happy families and still the same big teddy at the door.' },
]

const team = [
  { name: 'Nadia', role: 'Founder & Chief Toy Tester', avatar: '👩🏻‍🦱', color: 'bg-berry/15' },
  { name: 'Omar', role: 'Party Planner', avatar: '🧔🏽', color: 'bg-sunny/30' },
  { name: 'Lea', role: 'Workshop Teacher', avatar: '👩🏼‍🎨', color: 'bg-mint/20' },
  { name: 'Sami', role: 'The Toy Doctor', avatar: '👨🏻‍🔧', color: 'bg-sky/20' },
]

export default function About() {
  return (
    <>
      <PageHeader
        tag="About us"
        title="A little shop with a big heart"
        text="We started Kid's Heaven because we believe every child deserves a place full of wonder."
        color="bg-berry/10"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
          <div className="grid aspect-square place-items-center rounded-[2rem] bg-sunny text-8xl">🎠</div>
          <div className="mt-10 grid aspect-square place-items-center rounded-[2rem] bg-sky text-8xl">🪀</div>
          <div className="-mt-10 grid aspect-square place-items-center rounded-[2rem] bg-mint text-8xl">🛝</div>
          <div className="grid aspect-square place-items-center rounded-[2rem] bg-berry text-8xl">🎪</div>
        </div>
        <div>
          <span className="font-extrabold uppercase tracking-widest text-berry">Our story</span>
          <h2 className="mt-2 text-4xl font-bold">It all started with one teddy bear</h2>
          <p className="mt-5 text-lg text-ink/70">
            Back in 2012, Nadia could not find a toy shop in the neighbourhood where kids were actually allowed to play.
            So she opened one. The first Kid's Heaven had two shelves, a reading corner and a giant teddy bear by the door
            that every child had to hug on the way in.
          </p>
          <p className="mt-4 text-lg text-ink/70">
            Today we are a lot bigger, but the idea is the same. Touch the toys, try the games, ask us anything.
            We would rather you leave with the right toy than with an expensive one.
          </p>
          <Link to="/shop" className="btn-primary mt-8">Visit the shop</Link>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle tag="What we believe" title="Our values" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-[2rem] bg-cream p-8 text-center">
                <span className="text-5xl">{v.icon}</span>
                <h3 className="mt-4 text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-ink/65">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <SectionTitle tag="Our journey" title="How we got here" />
        <ol className="relative space-y-8 border-l-4 border-dashed border-sunny pl-8">
          {timeline.map((t) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[46px] top-1 h-6 w-6 rounded-full border-4 border-cream bg-berry" />
              <p className="font-display text-2xl font-bold text-berry">{t.year}</p>
              <p className="mt-1 text-lg text-ink/70">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <SectionTitle tag="The team" title="Meet the grown-up kids" text="The people who unpack the boxes, test the toys and plan the parties." />
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="rounded-[2rem] bg-white p-6 text-center shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1">
              <div className={`mx-auto grid h-28 w-28 place-items-center rounded-full text-6xl ${m.color}`}>{m.avatar}</div>
              <h3 className="mt-4 text-xl font-semibold">{m.name}</h3>
              <p className="text-sm font-semibold text-ink/55">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
