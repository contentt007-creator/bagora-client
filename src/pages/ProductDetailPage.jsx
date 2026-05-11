import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai'
import SEOHead from '../components/SEOHead'
import Breadcrumb from '../components/Breadcrumb'
import ReviewStars from '../components/ReviewStars'
import ProductGrid from '../components/ProductGrid'
import { useProduct, useProducts } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice, calcDiscount } from '../utils/formatPrice'
import { productSchema } from '../utils/seoConfig'
import api from '../utils/api'
import { toast } from 'react-toastify'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const { data: product, isLoading } = useProduct(slug)
  const { data: relatedData } = useProducts(
    product ? { category: product.category, limit: 4 } : {}
  )
  const { addToCart } = useCart()
  const { toggle, isWishlisted } = useWishlist()
  const { user } = useAuth()

  const [activeImg, setActiveImg] = useState(0)
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewComment, setReviewComment] = useState('')
  const [reviews, setReviews] = useState([])
  const [submittingReview, setSubmittingReview] = useState(false)

  const loadReviews = async () => {
    if (!product) return
    const { data } = await api.get(`/reviews/${product._id}`)
    setReviews(data)
  }

  const submitReview = async (e) => {
    e.preventDefault()
    if (!reviewRating) return toast.warning('Please select a rating')
    setSubmittingReview(true)
    try {
      await api.post(`/reviews/${product._id}`, { rating: reviewRating, comment: reviewComment })
      toast.success('Review submitted! ✅')
      setReviewRating(0)
      setReviewComment('')
      loadReviews()
    } catch (err) {
      toast.error(err || 'Failed to submit review')
    } finally {
      setSubmittingReview(false)
    }
  }

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
          <div className="skeleton" style={{ height: 500, borderRadius: 16 }} />
          <div>
            <div className="skeleton skeleton-line" style={{ height: 20, marginBottom: 16, width: '60%' }} />
            <div className="skeleton skeleton-line" style={{ height: 36, marginBottom: 16 }} />
            <div className="skeleton skeleton-line" style={{ height: 16, width: '40%', marginBottom: 24 }} />
          </div>
        </div>
      </div>
    )
  }

  if (!product) return (
    <div className="not-found">
      <div>
        <p className="not-found-title">Product not found</p>
        <Link to="/shop" className="btn btn-amber">Back to Shop</Link>
      </div>
    </div>
  )

  const pct = product.discountPrice ? calcDiscount(product.price, product.discountPrice) : null
  const wishlisted = isWishlisted(product._id)
  const relatedProducts = relatedData?.products?.filter((p) => p._id !== product._id).slice(0, 4) || []

  return (
    <>
      <SEOHead
        title={product.metaTitle || `Buy ${product.name} in Bangladesh | Bagora`}
        description={product.metaDescription || product.shortDescription}
        schema={productSchema(product)}
      />

      <div className="product-detail">
        <div className="container">
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'Shop', href: '/shop' },
            { label: product.category.replace(/-/g, ' '), href: `/shop?category=${product.category}` },
            { label: product.name },
          ]} />

          <div className="product-detail-grid">
            {/* Image Gallery */}
            <div>
              <div className="gallery-main">
                <img
                  src={product.images?.[activeImg]}
                  alt={product.name}
                  style={{ transition: 'opacity 0.2s' }}
                />
              </div>
              {product.images?.length > 1 && (
                <div className="gallery-thumbs">
                  {product.images.map((img, i) => (
                    <div
                      key={i}
                      className={`gallery-thumb ${activeImg === i ? 'active' : ''}`}
                      onClick={() => setActiveImg(i)}
                    >
                      <img src={img} alt={`View ${i + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="product-info-panel">
              <span className="product-category-pill">{product.category.replace(/-/g, ' ')}</span>
              <h1 className="product-title">{product.name}</h1>

              <ReviewStars rating={product.rating} count={product.numReviews} size={16} />

              <div className="product-price-row">
                {product.discountPrice ? (
                  <>
                    <span className="product-price-sale">{formatPrice(product.discountPrice)}</span>
                    <span className="product-price-orig">{formatPrice(product.price)}</span>
                    {pct && <span className="product-discount-badge">{pct}% OFF</span>}
                  </>
                ) : (
                  <span className="product-price-sale">{formatPrice(product.price)}</span>
                )}
              </div>

              <p className="product-short-desc">{product.shortDescription}</p>

              {product.colors?.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                  <p className="product-option-label">Color: {selectedColor || 'Select'}</p>
                  <div className="color-selector">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        className={`color-option ${selectedColor === c ? 'selected' : ''}`}
                        onClick={() => setSelectedColor(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="qty-row">
                <p className="product-option-label" style={{ marginBottom: 0 }}>Qty:</p>
                <div className="qty-stepper-lg">
                  <button className="qty-btn-lg" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span className="qty-num-lg">{qty}</span>
                  <button className="qty-btn-lg" onClick={() => setQty(qty + 1)}>+</button>
                </div>
                <span style={{ fontSize: 13, color: 'var(--gray-600)' }}>
                  {product.stock > 0 ? `${product.stock} in stock` : '❌ Out of stock'}
                </span>
              </div>

              <div className="product-actions">
                <button
                  className="btn btn-amber btn-full btn-lg"
                  onClick={() => addToCart(product, qty, selectedColor)}
                  disabled={product.stock === 0}
                >
                  🛍 Add to Cart
                </button>
                <button
                  className="btn btn-outline-navy btn-full"
                  onClick={() => toggle(product._id)}
                >
                  {wishlisted ? <AiFillHeart color="#e53e3e" /> : <AiOutlineHeart />}
                  &nbsp;{wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
              </div>

              {/* Details Table */}
              <table className="product-detail-table">
                <tbody>
                  {product.material && <tr><th>Material</th><td>{product.material}</td></tr>}
                  {product.capacity && <tr><th>Capacity</th><td>{product.capacity}</td></tr>}
                  {product.weight && <tr><th>Weight</th><td>{product.weight}</td></tr>}
                  {product.sku && <tr><th>SKU</th><td>{product.sku}</td></tr>}
                  {product.colors?.length > 0 && <tr><th>Colors</th><td>{product.colors.join(', ')}</td></tr>}
                </tbody>
              </table>

              {/* Delivery Info */}
              <div className="delivery-box">
                <p>🚚 <strong>Dhaka City:</strong> Same Day Delivery — Order before 2 PM</p>
                <p>📦 <strong>Outside Dhaka:</strong> 2-3 business days — ৳80 shipping</p>
                <p>✅ <strong>Free shipping</strong> on Dhaka orders over ৳999</p>
              </div>
              <div className="return-box">🔄 <strong>7-day easy return</strong> — Hassle-free, no questions asked</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="product-tabs">
            <div className="tab-nav">
              {['description', 'reviews', 'shipping'].map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => { setActiveTab(tab); if (tab === 'reviews') loadReviews() }}
                >
                  {tab === 'description' ? 'Description' : tab === 'reviews' ? `Reviews (${product.numReviews})` : 'Shipping & Returns'}
                </button>
              ))}
            </div>

            {activeTab === 'description' && (
              <div style={{ color: 'var(--gray-800)', lineHeight: 1.8, fontSize: 15 }}>
                <p>{product.description}</p>
                {product.tags?.length > 0 && (
                  <div style={{ marginTop: 24, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {product.tags.map((tag) => (
                      <span key={tag} style={{ background: 'var(--lavender)', color: 'var(--navy)', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                {reviews.map((r) => (
                  <div key={r._id} className="review-item">
                    <div className="review-header">
                      <div>
                        <p className="reviewer-name">{r.name}</p>
                        <ReviewStars rating={r.rating} size={14} />
                      </div>
                      <p className="review-date">{new Date(r.createdAt).toLocaleDateString('en-BD')}</p>
                    </div>
                    <p className="review-comment">{r.comment}</p>
                  </div>
                ))}

                {user ? (
                  <div className="review-form-wrap">
                    <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--navy)', marginBottom: 20 }}>Write a Review</h4>
                    <form onSubmit={submitReview}>
                      <div className="form-group">
                        <label className="form-label">Rating</label>
                        <div className="star-rating-input">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button type="button" key={s} className={s <= reviewRating ? 'active' : ''} onClick={() => setReviewRating(s)}>★</button>
                          ))}
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Your Review</label>
                        <textarea className="form-control" rows={4} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Share your experience with this bag..." required />
                      </div>
                      <button type="submit" className="btn btn-amber" disabled={submittingReview}>
                        {submittingReview ? 'Submitting...' : 'Submit Review'}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: 32, background: 'var(--gray-100)', borderRadius: 12, marginTop: 24 }}>
                    <p style={{ marginBottom: 16, color: 'var(--gray-600)' }}>Login to write a review</p>
                    <Link to="/login" className="btn btn-amber">Login to Review</Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'shipping' && (
              <div style={{ lineHeight: 1.9, fontSize: 15 }}>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Delivery Information</h4>
                <p>🚚 <strong>Dhaka City:</strong> Same-day delivery when ordered before 2 PM. ৳80 shipping, FREE on orders over ৳999.</p>
                <p>📦 <strong>Outside Dhaka:</strong> 2-3 business days. ৳80 flat shipping fee.</p>
                <br />
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Return Policy</h4>
                <p>🔄 We offer a <strong>7-day hassle-free return</strong> policy. If you're not satisfied with your purchase, contact us within 7 days of delivery for a full refund or exchange.</p>
                <p style={{ marginTop: 8 }}>📞 Call or WhatsApp: <strong>01700-000000</strong></p>
              </div>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <div className="section-header" style={{ textAlign: 'left' }}>
                <h2 className="section-title">You May Also Like</h2>
                <div className="section-title-underline" style={{ margin: '12px 0' }} />
              </div>
              <ProductGrid products={relatedProducts} isLoading={false} />
            </div>
          )}
        </div>
      </div>
    </>
  )
}
