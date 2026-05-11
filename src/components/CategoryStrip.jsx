import { Link } from 'react-router-dom'
import { useCategories } from '../hooks/useProducts'

const FALLBACK = [
  { slug: 'backpack', label: 'Backpacks', icon: '🎒', count: 0 },
  { slug: 'laptop-bag', label: 'Laptop Bags', icon: '💼', count: 0 },
  { slug: 'handbag', label: 'Handbags', icon: '👜', count: 0 },
  { slug: 'tote-bag', label: 'Tote Bags', icon: '🛍', count: 0 },
  { slug: 'travel-bag', label: 'Travel Bags', icon: '✈️', count: 0 },
  { slug: 'sling-bag', label: 'Sling Bags', icon: '👝', count: 0 },
  { slug: 'school-bag', label: 'School Bags', icon: '🎓', count: 0 },
  { slug: 'office-bag', label: 'Office Bags', icon: '🗂', count: 0 },
  { slug: 'clutch', label: 'Clutches', icon: '👛', count: 0 },
  { slug: 'wallet', label: 'Wallets', icon: '💳', count: 0 },
]

export default function CategoryStrip() {
  const { data: categories } = useCategories()
  const cats = categories || FALLBACK

  return (
    <section className="category-strip">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <div className="section-title-underline" />
        </div>
        <div className="category-grid">
          {cats.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="category-card"
            >
              <div className="category-icon">{cat.icon}</div>
              <div className="category-label">{cat.label}</div>
              {cat.count > 0 && <div className="category-count">{cat.count} items</div>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
