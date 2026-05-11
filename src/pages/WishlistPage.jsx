import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import ProductGrid from '../components/ProductGrid'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import api from '../utils/api'

export default function WishlistPage() {
  const { user } = useAuth()
  const { setWishlistIds } = useWishlist()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return setLoading(false)
    api.get('/users/wishlist').then(({ data }) => {
      setProducts(data)
      setWishlistIds(data.map((p) => p._id))
    }).finally(() => setLoading(false))
  }, [user])

  return (
    <>
      <SEOHead title="My Wishlist | Bagora" description="Your saved bags on Bagora Bangladesh." />
      <div className="wishlist-page">
        <div className="container">
          <h1 className="section-title" style={{ marginBottom: 12 }}>My Wishlist ♡</h1>
          <p style={{ color: 'var(--gray-600)', marginBottom: 40 }}>
            {products.length} saved item{products.length !== 1 ? 's' : ''}
          </p>

          {!user ? (
            <div className="empty-state">
              <div className="empty-state-icon">♡</div>
              <p className="empty-state-title">Save your favorites ♡</p>
              <p className="empty-state-text">Login to view and manage your wishlist</p>
              <br />
              <Link to="/login" className="btn btn-amber">Login →</Link>
            </div>
          ) : (
            <ProductGrid products={products} isLoading={loading} />
          )}
        </div>
      </div>
    </>
  )
}
