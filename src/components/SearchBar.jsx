import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AiOutlineSearch } from 'react-icons/ai'
import { useSearchProducts } from '../hooks/useProducts'
import { formatPrice } from '../utils/formatPrice'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const ref = useRef()
  const debounced = useDebounce(query, 300)
  const { data: results } = useSearchProducts(debounced)

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setOpen(false)
      setQuery('')
    }
  }

  return (
    <div className="navbar-search" ref={ref}>
      <form onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="ব্যাগ খুঁজুন... Search bags"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => query && setOpen(true)}
        />
        <AiOutlineSearch className="navbar-search-icon" />
      </form>

      {open && results?.length > 0 && (
        <div className="search-dropdown">
          {results.slice(0, 6).map((p) => (
            <div
              key={p._id}
              className="search-dropdown-item"
              onClick={() => { navigate(`/shop/${p.slug}`); setOpen(false); setQuery('') }}
            >
              <img src={p.images?.[0]} alt={p.name} />
              <div className="search-dropdown-item-info">
                <div className="search-dropdown-item-name">{p.name}</div>
                <div className="search-dropdown-item-price">
                  {formatPrice(p.discountPrice || p.price)}
                </div>
              </div>
            </div>
          ))}
          <div
            className="search-dropdown-item"
            style={{ justifyContent: 'center', fontWeight: 700, color: '#F8B03D' }}
            onClick={handleSubmit}
          >
            See all results for "{query}" →
          </div>
        </div>
      )}
    </div>
  )
}

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}
