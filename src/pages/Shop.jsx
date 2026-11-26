import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ageGroups, categories, toys } from '../data/toys'
import ToyCard from '../components/ToyCard'
import PageHeader from '../components/PageHeader'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [age, setAge] = useState('all')
  const [sort, setSort] = useState('popular')
  const category = params.get('category') || 'all'

  const pickCategory = (id) => {
    if (id === 'all') setParams({})
    else setParams({ category: id })
  }

  const results = useMemo(() => {
    let list = toys.filter((t) => {
      const matchCat = category === 'all' || t.category === category
      const matchAge = age === 'all' || t.ageGroup === age
      const matchText = t.name.toLowerCase().includes(search.trim().toLowerCase())
      return matchCat && matchAge && matchText
    })

    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    if (sort === 'popular') list = [...list].sort((a, b) => b.reviews - a.reviews)

    return list
  }, [category, age, search, sort])

  const reset = () => {
    setSearch('')
    setAge('all')
    setSort('popular')
    setParams({})
  }

  return (
    <>
      <PageHeader
        tag="The toy shop"
        title="Pick something fun"
        text="Search, filter and find a toy that will make someone's day."
        color="bg-sunny/25"
      />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-ink/5">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <svg viewBox="0 0 24 24" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for a toy..."
                className="field !pl-12"
              />
            </div>
            <select value={age} onChange={(e) => setAge(e.target.value)} className="field font-semibold md:w-44">
              {ageGroups.map((a) => (
                <option key={a.id} value={a.id}>{a.label}</option>
              ))}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="field font-semibold md:w-48">
              <option value="popular">Most popular</option>
              <option value="rating">Top rated</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => pickCategory('all')}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                category === 'all' ? 'bg-ink text-white' : 'bg-cream hover:bg-sunny/40'
              }`}
            >
              Everything
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => pickCategory(c.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  category === c.id ? 'bg-ink text-white' : 'bg-cream hover:bg-sunny/40'
                }`}
              >
                {c.emoji} {c.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-6 mt-8 font-bold text-ink/55">
          Showing {results.length} {results.length === 1 ? 'toy' : 'toys'}
        </p>

        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((toy) => (
              <ToyCard key={toy.id} toy={toy} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] bg-white py-20 text-center">
            <p className="text-6xl">🙈</p>
            <h3 className="mt-4 text-2xl font-semibold">No toys found</h3>
            <p className="mt-2 text-ink/60">Try a different search or clear the filters.</p>
            <button onClick={reset} className="btn-primary mt-6">Clear filters</button>
          </div>
        )}
      </section>
    </>
  )
}
