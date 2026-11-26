export default function SectionTitle({ tag, title, text, center = true }) {
  return (
    <div className={`mb-10 ${center ? 'mx-auto max-w-2xl text-center' : ''}`}>
      {tag && <span className="font-extrabold uppercase tracking-widest text-berry">{tag}</span>}
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-ink/65">{text}</p>}
    </div>
  )
}
