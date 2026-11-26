export default function PageHeader({ tag, title, text, color = 'bg-sky/15' }) {
  return (
    <section className={`relative overflow-hidden ${color}`}>
      <div className="float absolute -left-10 top-6 h-32 w-32 rounded-full bg-sunny/40 blur-2xl" />
      <div className="float-slow absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-berry/25 blur-2xl" />
      <div className="relative mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">
        {tag && (
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-berry shadow-sm">
            {tag}
          </span>
        )}
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl md:text-6xl">{title}</h1>
        {text && <p className="mx-auto mt-4 max-w-2xl text-lg text-ink/70">{text}</p>}
      </div>
    </section>
  )
}
