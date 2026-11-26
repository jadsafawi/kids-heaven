import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'

const services = [
  {
    icon: '🎂',
    title: 'Birthday Parties',
    text: 'A private play room, a games host, decorations and goodie bags. Up to 20 kids, 2 hours of non-stop fun.',
    color: 'bg-berry/10',
    accent: 'text-berry',
  },
  {
    icon: '🎁',
    title: 'Gift Wrapping',
    text: 'Choose from 12 paper designs, add a ribbon and a handwritten card. Always free with any purchase.',
    color: 'bg-sunny/25',
    accent: 'text-[#c98a00]',
  },
  {
    icon: '🚚',
    title: 'Same-Day Delivery',
    text: 'Order before 2 PM and we deliver to your door anywhere in Beirut on the same day.',
    color: 'bg-sky/15',
    accent: 'text-[#1a9cc4]',
  },
  {
    icon: '📋',
    title: 'Gift Registry',
    text: 'Create a wish list for birthdays or baby showers and share it with family so nobody buys the same toy twice.',
    color: 'bg-mint/15',
    accent: 'text-[#22a77a]',
  },
  {
    icon: '🔧',
    title: 'Toy Doctor',
    text: 'Broken wheel? Torn teddy? Our toy doctor fixes favourite toys so they can keep playing for years.',
    color: 'bg-grape/10',
    accent: 'text-grape',
  },
  {
    icon: '🎨',
    title: 'Weekend Workshops',
    text: 'Painting, clay and Lego building classes every Saturday morning for kids aged 4 to 10.',
    color: 'bg-peach/15',
    accent: 'text-peach',
  },
]

const packages = [
  {
    name: 'Little Party',
    price: 149,
    kids: 'Up to 10 kids',
    perks: ['1.5 hours in the play room', 'Balloons and decorations', 'Goodie bag for each guest', 'Free gift for the birthday kid'],
  },
  {
    name: 'Super Party',
    price: 249,
    kids: 'Up to 20 kids',
    popular: true,
    perks: ['2 hours in the play room', 'Games host and treasure hunt', 'Themed decorations', 'Goodie bags and party snacks', '$30 toy voucher'],
  },
  {
    name: 'Mega Party',
    price: 379,
    kids: 'Up to 30 kids',
    perks: ['3 hours, whole party floor', 'Magician or face painter', 'Custom birthday cake', 'Photo booth with props', '$50 toy voucher'],
  },
]

const faqs = [
  { q: 'Can I return a toy that was a gift?', a: 'Yes. Bring it back within 30 days with the gift receipt and you can swap it for any other toy or get store credit.' },
  { q: 'How early should I book a birthday party?', a: 'Weekends fill up quickly, so we suggest booking 2 to 3 weeks ahead. Weekday parties can usually be booked a few days before.' },
  { q: 'Do you deliver outside Beirut?', a: 'We deliver all over Lebanon. Outside Beirut it takes 2 to 3 working days and the fee depends on the area.' },
  { q: 'Are your toys safe for babies?', a: 'Every toy has a clear age label. Toys marked 0+ have no small parts and use non-toxic materials that are safe for teething.' },
  { q: 'Do you have discounts for schools and nurseries?', a: 'Yes, schools and nurseries get 15% off bulk orders. Just get in touch through the contact page.' },
]

export default function Services() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <PageHeader
        tag="Our services"
        title="More than just a toy store"
        text="From birthday bashes to fixing a much loved teddy, here's everything we do to make families smile."
        color="bg-mint/15"
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lg">
              <span className={`grid h-16 w-16 place-items-center rounded-2xl text-4xl transition group-hover:rotate-12 ${s.color}`}>
                {s.icon}
              </span>
              <h3 className={`mt-6 text-2xl font-semibold ${s.accent}`}>{s.title}</h3>
              <p className="mt-3 text-ink/65">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="parties" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle
            tag="Party packages"
            title="Pick your party"
            text="All packages include setup, cleanup and a team member who makes sure everyone has fun."
          />
          <div className="grid items-center gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-[2.5rem] p-8 ${
                  p.popular ? 'bg-ink text-white shadow-2xl lg:scale-105 lg:py-12' : 'bg-cream'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-sunny px-4 py-1.5 text-sm font-extrabold text-ink">
                    Most booked
                  </span>
                )}
                <h3 className="text-2xl font-semibold">{p.name}</h3>
                <p className={`text-sm font-bold ${p.popular ? 'text-white/60' : 'text-ink/50'}`}>{p.kids}</p>
                <p className="mt-6 font-display text-5xl font-bold">
                  ${p.price}
                  <span className={`text-base font-semibold ${p.popular ? 'text-white/60' : 'text-ink/50'}`}> / party</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs ${p.popular ? 'bg-sunny text-ink' : 'bg-mint text-white'}`}>
                        ✓
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact?subject=party&package=${encodeURIComponent(p.name)}`}
                  className={`mt-8 w-full ${p.popular ? 'btn-yellow' : 'btn-ghost'}`}
                >
                  Book this party
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <SectionTitle tag="FAQ" title="Questions parents ask us" />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-semibold"
              >
                {f.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-xl transition ${openFaq === i ? 'rotate-45 bg-berry text-white' : ''}`}>
                  +
                </span>
              </button>
              {openFaq === i && <p className="pop px-6 pb-6 text-ink/70">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
