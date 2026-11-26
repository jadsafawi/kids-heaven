import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

const subjects = [
  { value: 'general', label: 'General question' },
  { value: 'order', label: 'My order' },
  { value: 'party', label: 'Birthday party booking' },
  { value: 'school', label: 'School / bulk order' },
]

const info = [
  { icon: '📍', title: 'Visit us', lines: ['Hamra Street, Beirut', 'Next to the big blue bookshop'], color: 'bg-berry/10' },
  { icon: '📞', title: 'Call us', lines: ['03/810571', 'Calls and WhatsApp'], color: 'bg-sunny/25' },
  { icon: '✉️', title: 'Email us', lines: ['hello@kidsheaven.com', 'parties@kidsheaven.com'], color: 'bg-sky/15' },
  { icon: '🕘', title: 'Opening hours', lines: ['Mon - Sat: 9:00 - 21:00', 'Sunday: 11:00 - 19:00'], color: 'bg-mint/15' },
]

export default function Contact() {
  const [params] = useSearchParams()
  const pkg = params.get('package')

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: params.get('subject') || 'general',
    message: pkg ? `Hi! I would like to book the ${pkg} package. ` : '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please tell us your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'That email does not look right'
    if (form.phone && !/^[+\d\s/-]{6,}$/.test(form.phone)) errs.phone = 'Use numbers only'
    if (form.message.trim().length < 10) errs.message = 'Your message should be at least 10 characters'
    return errs
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  const startOver = () => {
    setForm({ name: '', email: '', phone: '', subject: 'general', message: '' })
    setSent(false)
  }

  return (
    <>
      <PageHeader
        tag="Contact"
        title="Say hello!"
        text="Questions about a toy, an order or a party? Drop us a message and we'll get back to you within a day."
        color="bg-grape/10"
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((i) => (
            <div key={i.title} className={`rounded-[2rem] ${i.color} p-6`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl shadow-sm">{i.icon}</span>
              <h3 className="mt-4 text-xl font-semibold">{i.title}</h3>
              {i.lines.map((l) => (
                <p key={l} className="text-ink/65">{l}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="rounded-[2.5rem] bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-10 lg:col-span-3">
            {sent ? (
              <div className="pop py-12 text-center">
                <p className="text-7xl">💌</p>
                <h2 className="mt-6 text-3xl font-bold">Message sent!</h2>
                <p className="mt-3 text-ink/65">
                  Thanks {form.name.split(' ')[0]}, we got your message and will reply to {form.email} very soon.
                </p>
                <button onClick={startOver} className="btn-ghost mt-8">Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <h2 className="text-3xl font-bold">Send us a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-bold">Your name *</label>
                    <input name="name" value={form.name} onChange={update} className="field" placeholder="Jad Safawi" />
                    {errors.name && <p className="mt-1 text-sm font-bold text-berry">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-bold">Email *</label>
                    <input name="email" type="email" value={form.email} onChange={update} className="field" placeholder="jad@gmail.com" />
                    {errors.email && <p className="mt-1 text-sm font-bold text-berry">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-bold">Phone</label>
                    <input name="phone" value={form.phone} onChange={update} className="field" placeholder="03/810571" />
                    {errors.phone && <p className="mt-1 text-sm font-bold text-berry">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-bold">Subject</label>
                    <select name="subject" value={form.subject} onChange={update} className="field">
                      {subjects.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block font-bold">Message *</label>
                  <textarea
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={update}
                    className="field resize-none"
                    placeholder="How can we help?"
                  />
                  {errors.message && <p className="mt-1 text-sm font-bold text-berry">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">Send message ✈️</button>
              </form>
            )}
          </div>

          <div className="overflow-hidden rounded-[2.5rem] bg-white shadow-sm ring-1 ring-ink/5 lg:col-span-2">
            <iframe
              title="Kid's Heaven location"
              src="https://www.google.com/maps?q=Hamra+Street+Beirut&output=embed"
              className="h-full min-h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
