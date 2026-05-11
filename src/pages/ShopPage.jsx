import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import Breadcrumb from '../components/Breadcrumb'
import FilterSidebar from '../components/FilterSidebar'
import ProductGrid from '../components/ProductGrid'
import { useProducts } from '../hooks/useProducts'

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'best_selling', label: 'Best Selling' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    color: searchParams.get('color') || '',
    material: searchParams.get('material') || '',
    sort: searchParams.get('sort') || '',
    page: Number(searchParams.get('page')) || 1,
  })

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: searchParams.get('category') || '',
      sort: searchParams.get('sort') || prev.sort,
    }))
  }, [searchParams])

  const queryParams = Object.fromEntries(
    Object.entries({ ...filters, limit: 12 }).filter(([, v]) => v !== '' && v !== 0)
  )

  const { data, isLoading } = useProducts(queryParams)
  const products = data?.products || []
  const total = data?.total || 0
  const pages = data?.pages || 1

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    const params = Object.fromEntries(Object.entries(newFilters).filter(([, v]) => v !== ''))
    setSearchParams(params)
  }

  const handlePageChange = (p) => handleFilterChange({ ...filters, page: p })

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    ...(filters.category ? [{ label: filters.category.replace(/-/g, ' '), href: null }] : []),
  ]

  return (
    <>
      <SEOHead
        title={`${filters.category ? filters.category.replace(/-/g, ' ') + ' - ' : ''}Shop All Bags | Bagora Bangladesh`}
        description="Shop all bags at Bagora Bangladesh. Backpacks, laptop bags, handbags, travel bags & more. Best prices with fast delivery."
      />

      <div className="container" style={{ padding: '24px 24px 0' }}>
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <div className="container" style={{ padding: '0 24px 80px' }}>
        <div className="shop-layout">
          <FilterSidebar filters={filters} onChange={handleFilterChange} />

          <div className="shop-main">
            <div className="shop-topbar">
              <p className="shop-count">
                Showing <strong>{products.length}</strong> of <strong>{total}</strong> bags
              </p>
              <select
                className="sort-select"
                value={filters.sort}
                onChange={(e) => handleFilterChange({ ...filters, sort: e.target.value, page: 1 })}
              >
                <option value="">Sort By</option>
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <ProductGrid products={products} isLoading={isLoading} cols={3} />

            {pages > 1 && (
              <div className="pagination">
                <button className="page-btn" onClick={() => handlePageChange(filters.page - 1)} disabled={filters.page === 1}>‹</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={`page-btn ${filters.page === p ? 'active' : ''}`}
                    onClick={() => handlePageChange(p)}
                  >
                    {p}
                  </button>
                ))}
                <button className="page-btn" onClick={() => handlePageChange(filters.page + 1)} disabled={filters.page === pages}>›</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
