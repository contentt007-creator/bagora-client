import { Link, useNavigate } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import ProductGrid from '../components/ProductGrid'
import { useCart } from '../context/CartContext'
import { useFeaturedProducts } from '../hooks/useProducts'
import { formatPrice, calcShipping } from '../utils/formatPrice'
import { AiOutlineDelete } from 'react-icons/ai'

export default function CartPage() {
  const { items, removeFromCart, updateQty, subtotal, clearCart } = useCart()
  const { data: suggested } = useFeaturedProducts()
  const navigate = useNavigate()
  const shipping = calcShipping(subtotal, 'Dhaka')
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <>
        <SEOHead title="Your Cart | Bagora" description="Your shopping cart at Bagora Bangladesh." />
        <div className="cart-page">
          <div className="container">
            <div className="cart-empty" style={{ paddingTop: 80 }}>
              <div className="cart-empty-icon">🛍</div>
              <p className="cart-empty-text">Your cart is empty. Let's fix that!</p>
              <p className="cart-empty-sub">Discover our amazing bag collection</p>
              <br />
              <Link to="/shop" className="btn btn-amber btn-lg">Shop Now →</Link>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEOHead title="Your Cart | Bagora" description="Review your cart and checkout at Bagora Bangladesh." />
      <div className="cart-page">
        <div className="container">
          <h1 className="section-title" style={{ marginBottom: 32 }}>Shopping Cart ({items.length} items)</h1>
          <div className="cart-page-grid">
            {/* Cart Items */}
            <div>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={`${item._id}-${item.color}`}>
                      <td>
                        <div className="cart-product-cell">
                          <img src={item.images?.[0]} alt={item.name} className="cart-product-img" />
                          <div>
                            <p className="cart-product-name">{item.name}</p>
                            {item.color && <p className="cart-product-variant">Color: {item.color}</p>}
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: 600, color: 'var(--navy)' }}>
                        {formatPrice(item.discountPrice || item.price)}
                      </td>
                      <td>
                        <div className="qty-stepper">
                          <button className="qty-btn" onClick={() => updateQty(item._id, item.color, item.qty - 1)}>−</button>
                          <span className="qty-num">{item.qty}</span>
                          <button className="qty-btn" onClick={() => updateQty(item._id, item.color, item.qty + 1)}>+</button>
                        </div>
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--amber)' }}>
                        {formatPrice((item.discountPrice || item.price) * item.qty)}
                      </td>
                      <td>
                        <button
                          onClick={() => removeFromCart(item._id, item.color)}
                          style={{ color: 'var(--gray-600)', background: 'transparent', fontSize: 20 }}
                        >
                          <AiOutlineDelete />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
                <Link to="/shop" className="btn btn-outline-navy">← Continue Shopping</Link>
                <button onClick={clearCart} className="btn btn-sm" style={{ color: 'var(--gray-600)', background: 'transparent' }}>Clear Cart</button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="cart-page-summary">
              <h3 className="order-summary-title">Order Summary</h3>

              <div className="order-line">
                <span className="order-line-label">Subtotal ({items.length} items)</span>
                <span className="order-line-val">{formatPrice(subtotal)}</span>
              </div>
              <div className="order-line">
                <span className="order-line-label">Shipping (Dhaka)</span>
                <span className="order-line-val" style={{ color: shipping === 0 ? 'green' : 'inherit' }}>
                  {shipping === 0 ? 'FREE ✅' : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: 12, color: 'var(--gray-600)', marginTop: -8, marginBottom: 8 }}>
                  Add {formatPrice(999 - subtotal)} more for free Dhaka delivery
                </p>
              )}
              <div className="order-line total">
                <span>Total</span>
                <span className="order-line-val">{formatPrice(total)}</span>
              </div>

              {/* Promo Code */}
              <div className="promo-form">
                <input type="text" placeholder="Promo code" />
                <button className="btn btn-sm btn-amber">Apply</button>
              </div>

              <button className="btn btn-amber btn-full btn-lg" onClick={() => navigate('/checkout')}>
                Proceed to Checkout →
              </button>

              <div className="trust-badges" style={{ marginTop: 20, flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
                <div className="trust-badge"><span>🔒</span> Secure Checkout</div>
                <div className="trust-badge"><span>🔄</span> 7-Day Easy Returns</div>
                <div className="trust-badge"><span>📱</span> bKash, Nagad, COD accepted</div>
              </div>
            </div>
          </div>

          {/* You may also like */}
          {suggested?.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <div className="section-header" style={{ textAlign: 'left', marginBottom: 32 }}>
                <h2 className="section-title">You May Also Like</h2>
                <div className="section-title-underline" style={{ margin: '12px 0' }} />
              </div>
              <ProductGrid products={suggested.slice(0, 4)} isLoading={false} />
            </div>
          )}
        </div>
      </div>
    </>
  )
}
