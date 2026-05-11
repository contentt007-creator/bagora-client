const CATEGORIES = [
  { slug: 'backpack', label: 'Backpacks' },
  { slug: 'laptop-bag', label: 'Laptop Bags' },
  { slug: 'handbag', label: 'Handbags' },
  { slug: 'tote-bag', label: 'Tote Bags' },
  { slug: 'travel-bag', label: 'Travel Bags' },
  { slug: 'sling-bag', label: 'Sling Bags' },
  { slug: 'school-bag', label: 'School Bags' },
  { slug: 'office-bag', label: 'Office Bags' },
  { slug: 'clutch', label: 'Clutches' },
  { slug: 'wallet', label: 'Wallets' },
]

const COLORS = [
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Navy Blue', hex: '#011A38' },
  { name: 'Olive', hex: '#6B6B35' },
  { name: 'Beige', hex: '#F5F0E8' },
  { name: 'Grey', hex: '#9E9E9E' },
  { name: 'Red', hex: '#CC2200' },
  { name: 'Tan', hex: '#D4A76A' },
]

const MATERIALS = ['Canvas', 'Leather', 'Polyester', 'Nylon', 'Jute', 'PU Leather']

export default function FilterSidebar({ filters, onChange }) {
  const { category, minPrice, maxPrice, color, material, sort } = filters

  const update = (key, val) => onChange({ ...filters, [key]: val, page: 1 })

  const toggleCategory = (slug) => update('category', category === slug ? '' : slug)
  const toggleColor = (name) => update('color', color === name ? '' : name)
  const toggleMaterial = (mat) => update('material', material === mat ? '' : mat)
  const clearAll = () =>
    onChange({ category: '', minPrice: '', maxPrice: '', color: '', material: '', sort: '', page: 1 })

  return (
    <aside className="filter-sidebar">
      <div className="filter-sidebar-inner">
        <div className="filter-title">
          Filters
          <button className="filter-clear" onClick={clearAll}>Clear All</button>
        </div>

        <div className="filter-section">
          <p className="filter-section-title">Category</p>
          {CATEGORIES.map((cat) => (
            <label key={cat.slug} className="filter-check">
              <input
                type="checkbox"
                checked={category === cat.slug}
                onChange={() => toggleCategory(cat.slug)}
              />
              <span>{cat.label}</span>
            </label>
          ))}
        </div>

        <div className="filter-section">
          <p className="filter-section-title">Price Range (৳)</p>
          <div className="price-range-inputs">
            <input
              type="number"
              className="price-input"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => update('minPrice', e.target.value)}
            />
            <span>–</span>
            <input
              type="number"
              className="price-input"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => update('maxPrice', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-section">
          <p className="filter-section-title">Color</p>
          <div className="filter-color-row">
            {COLORS.map((c) => (
              <div
                key={c.name}
                className={`color-circle ${color === c.name ? 'selected' : ''}`}
                style={{ background: c.hex, border: c.hex === '#F5F0E8' ? '1px solid #ddd' : undefined }}
                title={c.name}
                onClick={() => toggleColor(c.name)}
              />
            ))}
          </div>
        </div>

        <div className="filter-section">
          <p className="filter-section-title">Material</p>
          {MATERIALS.map((mat) => (
            <label key={mat} className="filter-check">
              <input
                type="checkbox"
                checked={material === mat}
                onChange={() => toggleMaterial(mat)}
              />
              <span>{mat}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  )
}
