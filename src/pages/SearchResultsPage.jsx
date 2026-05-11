import { useSearchParams } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import ProductGrid from '../components/ProductGrid'
import { useSearchProducts } from '../hooks/useProducts'

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const { data: results, isLoading } = useSearchProducts(q)

  return (
    <>
      <SEOHead
        title={`Search: "${q}" | Bagora Bangladesh`}
        description={`Search results for "${q}" at Bagora Bangladesh. Find the best bags.`}
      />
      <div className="search-page">
        <div className="container">
          <h1 className="search-title">
            Search results for: <span>"{q}"</span>
          </h1>
          {!isLoading && results !== undefined && (
            <p style={{ color: 'var(--gray-600)', marginBottom: 32 }}>
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </p>
          )}
          <ProductGrid products={results} isLoading={isLoading} />
        </div>
      </div>
    </>
  )
}
