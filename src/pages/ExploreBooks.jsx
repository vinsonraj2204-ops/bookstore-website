import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { books, categories } from '../data/books'
import BookCard from '../components/BookCard'

export default function ExploreBooks() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [category, setCategory] = useState(params.get('category') || '')
  const [maxPrice, setMaxPrice] = useState(1200)
  const [minRating, setMinRating] = useState(0)
  const search = params.get('search') || ''
  const [sort, setSort] = useState(params.get('sort') || 'featured')
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    const items = books.filter(book =>
      (!term || `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(term)) &&
      (!category || book.category === category) && book.price <= maxPrice && book.rating >= minRating,
    )
    if (sort === 'price-low') items.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') items.sort((a, b) => b.price - a.price)
    if (sort === 'popular') items.sort((a, b) => b.reviews - a.reviews)
    if (sort === 'newest') items.sort((a, b) => b.id.localeCompare(a.id, undefined, { numeric: true }))
    return items
  }, [search, category, maxPrice, minRating, sort])
  const updateCategory = value => { setCategory(value); setParams(current => { const next = new URLSearchParams(current); value ? next.set('category', value) : next.delete('category'); return next }) }
  return <div className="catalog-page">
    <div className="catalog-hero"><span className="section-kicker">A WORLD OF STORIES, ALL IN ONE PLACE</span><h1>Find your <em>next read.</em></h1><p>Take your time. There’s no wrong turn on a good bookshelf.</p></div>
    <div className="catalog-layout">
      <aside className={`filter-sidebar ${filtersOpen ? 'filters-open' : ''}`}><div className="filter-heading"><h3>Your kind of book</h3><button className="filter-close" onClick={() => setFiltersOpen(false)}><X size={18} /></button></div>
        <label className="filter-label">Browse by shelf</label><div className="filter-options"><button className={!category ? 'selected' : ''} onClick={() => updateCategory('')}>All books <span>{books.length}</span></button>{categories.map(item => <button key={item.name} className={category === item.name ? 'selected' : ''} onClick={() => updateCategory(item.name)}>{item.name}<span>{books.filter(book => book.category === item.name).length}</span></button>)}</div>
        <div className="filter-block"><label className="filter-label" htmlFor="price-range">A little budget? <b>₹{maxPrice}</b></label><input id="price-range" type="range" min="300" max="1200" step="50" value={maxPrice} onChange={event => setMaxPrice(Number(event.target.value))} /><div className="range-labels"><span>₹300</span><span>₹1,200</span></div></div>
        <div className="filter-block"><label className="filter-label" htmlFor="rating-filter">Reader rating</label><select id="rating-filter" value={minRating} onChange={event => setMinRating(Number(event.target.value))}><option value="0">All ratings</option><option value="4.5">4.5 & up</option><option value="4.7">4.7 & up</option><option value="4.8">4.8 & up</option></select></div>
        <button className="clear-filters" onClick={() => { updateCategory(''); setMaxPrice(1200); setMinRating(0) }}>Clear all filters</button>
      </aside>
      <div className="catalog-results"><div className="results-toolbar"><button className="filter-toggle" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16} /> Filters</button><span>{filtered.length} lovely {filtered.length === 1 ? 'read' : 'reads'}{search && <> for “{search}”</>}</span><label>Sort by <span className="select-wrap"><select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="popular">Most loved</option><option value="newest">Newest first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select><ChevronDown size={14} /></span></label></div>
        {filtered.length ? <div className="book-grid catalog-grid">{filtered.map((book, index) => <BookCard key={book.id} book={book} index={index} />)}</div> : <div className="empty-state"><span>✳</span><h2>No pages turned just yet.</h2><p>We couldn’t find a match. Try another title, author, or shelf.</p><button className="button button-dark" onClick={() => { setParams({}); setCategory(''); setMaxPrice(1200); setMinRating(0) }}>Show me all the books</button></div>}
      </div>
    </div>
    {filtersOpen && <button className="filter-backdrop" onClick={() => setFiltersOpen(false)} aria-label="Close filters" />}
  </div>
}
