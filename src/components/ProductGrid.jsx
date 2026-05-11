import ProductCard from './ProductCard'

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line w-1-2" />
        <div className="skeleton skeleton-line w-3-4" style={{ height: 16, marginBottom: 12 }} />
        <div className="skeleton skeleton-line w-1-4" />
      </div>
    </div>
  )
}

export default function ProductGrid({ products, isLoading, cols = 4 }) {
  const gridStyle = { gridTemplateColumns: `repeat(${cols}, 1fr)` }

  if (isLoading) {
    return (
      <div className="product-grid" style={gridStyle}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (!products?.length) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔍</div>
        <p className="empty-state-title">No bags found</p>
        <p className="empty-state-text">কোনো ব্যাগ পাওয়া যায়নি। অন্য কিছু খুঁজুন।</p>
      </div>
    )
  }

  return (
    <div className="product-grid" style={gridStyle}>
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  )
}
