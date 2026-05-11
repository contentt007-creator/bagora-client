import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice, calcShipping } from '../utils/formatPrice'
import api from '../utils/api'
import { toast } from 'react-toastify'

const DIVISIONS = ['Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Sylhet', 'Barisal', 'Rangpur', 'Mymensingh']

const PAYMENT_METHODS = [
  { id: 'bKash', label: 'bKash', icon: '📱', popular: true, number: '01700-000000' },
  { id: 'Nagad', label: 'Nagad', icon: '📱', number: '01700-000000' },
  { id: 'Rocket', label: 'Rocket', icon: '📱', number: '01700-000000' },
  { id: 'CashOnDelivery', label: 'Cash on Delivery', icon: '🚗' },
  { id: 'Card', label: 'Card (Visa/Mastercard)', icon: '💳' },
]

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const [delivery, setDelivery] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    street: '',
    area: '',
    city: 'Dhaka',
    division: 'Dhaka',
  })
  const [paymentMethod, setPaymentMethod] = useState('bKash')

  if (!user) {
    navigate('/login?redirect=checkout')
    return null
  }

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  const shipping = calcShipping(subtotal, delivery.city)
  const total = subtotal + shipping

  const handleDeliverySubmit = (e) => {
    e.preventDefault()
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePlaceOrder = async () => {
    setLoading(true)
    try {
      const orderItems = items.map((i) => ({
        product: i._id,
        name: i.name,
        image: i.images?.[0],
        price: i.discountPrice || i.price,
        qty: i.qty,
        color: i.color,
      }))

      const { data } = await api.post('/orders', {
        orderItems,
        shippingAddress: delivery,
        paymentMethod,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        totalPrice: total,
      })

      clearCart()
      navigate(`/order-success/${data._id}`)
    } catch (err) {
      toast.error(err || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  const StepIndicator = () => (
    <div className="step-indicator">
      <div className="step">
        <div className={`step-circle ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
          {step > 1 ? '✓' : '1'}
        </div>
        <span className={`step-label ${step === 1 ? 'active' : ''}`}>Delivery</span>
      </div>
      <div className={`step-line ${step > 1 ? 'done' : ''}`} />
      <div className="step">
        <div className={`step-circle ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
          {step > 2 ? '✓' : '2'}
        </div>
        <span className={`step-label ${step === 2 ? 'active' : ''}`}>Payment</span>
      </div>
      <div className={`step-line ${step > 2 ? 'done' : ''}`} />
      <div className="step">
        <div className={`step-circle ${step >= 3 ? 'active' : ''}`}>3</div>
        <span className={`step-label ${step === 3 ? 'active' : ''}`}>Review</span>
      </div>
    </div>
  )

  const OrderSummaryCard = () => (
    <div className="order-summary-card">
      <h3 className="order-summary-title">Order Summary</h3>
      {items.map((item) => (
        <div key={`${item._id}-${item.color}`} className="order-summary-item">
          <img src={item.images?.[0]} alt={item.name} className="order-summary-img" />
          <div className="order-summary-info">
            <p className="order-summary-name">{item.name}</p>
            <p className="order-summary-qty">{item.color && `${item.color} · `}Qty: {item.qty}</p>
          </div>
          <span className="order-summary-price">{formatPrice((item.discountPrice || item.price) * item.qty)}</span>
        </div>
      ))}
      <div className="order-line"><span className="order-line-label">Subtotal</span><span className="order-line-val">{formatPrice(subtotal)}</span></div>
      <div className="order-line"><span className="order-line-label">Shipping</span><span className="order-line-val" style={{ color: shipping === 0 ? 'green' : undefined }}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
      <div className="order-line total"><span>Total</span><span className="order-line-val">{formatPrice(total)}</span></div>
    </div>
  )

  return (
    <>
      <SEOHead title="Checkout | Bagora Bangladesh" description="Complete your Bagora order. Secure checkout with bKash, Nagad, Cash on Delivery." />
      <div className="checkout-page">
        <div className="container">
          <h1 className="section-title" style={{ marginBottom: 8 }}>Checkout</h1>
          <StepIndicator />

          <div className="checkout-grid">
            <div>
              {/* Step 1: Delivery */}
              {step === 1 && (
                <form onSubmit={handleDeliverySubmit}>
                  <div className="checkout-section">
                    <h2 className="checkout-section-title">📦 Delivery Information</h2>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input className="form-control" value={delivery.name} onChange={(e) => setDelivery({ ...delivery, name: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone (01XXXXXXXXX) *</label>
                        <input className="form-control" type="tel" pattern="01[0-9]{9}" value={delivery.phone} onChange={(e) => setDelivery({ ...delivery, phone: e.target.value })} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input className="form-control" type="email" value={delivery.email} onChange={(e) => setDelivery({ ...delivery, email: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Street Address *</label>
                      <input className="form-control" value={delivery.street} onChange={(e) => setDelivery({ ...delivery, street: e.target.value })} required placeholder="House #, Road #, Block" />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Area / Thana *</label>
                        <input className="form-control" value={delivery.area} onChange={(e) => setDelivery({ ...delivery, area: e.target.value })} required placeholder="e.g. Dhanmondi, Gulshan" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">City *</label>
                        <input className="form-control" value={delivery.city} onChange={(e) => setDelivery({ ...delivery, city: e.target.value })} required placeholder="e.g. Dhaka" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Division *</label>
                      <select className="form-control" value={delivery.division} onChange={(e) => setDelivery({ ...delivery, division: e.target.value })}>
                        {DIVISIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--gray-600)', marginTop: 8 }}>
                      🚚 {delivery.city.toLowerCase().includes('dhaka') ? 'Free delivery on orders over ৳999 in Dhaka!' : '৳80 shipping fee for outside Dhaka'}
                    </p>
                  </div>
                  <button type="submit" className="btn btn-amber btn-full btn-lg">Continue to Payment →</button>
                </form>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div>
                  <div className="checkout-section">
                    <h2 className="checkout-section-title">💳 Payment Method</h2>
                    {PAYMENT_METHODS.map((pm) => (
                      <div key={pm.id}>
                        <div
                          className={`payment-option ${paymentMethod === pm.id ? 'selected' : ''}`}
                          onClick={() => setPaymentMethod(pm.id)}
                        >
                          <span className="payment-icon">{pm.icon}</span>
                          <div>
                            <span className="payment-label">{pm.label}</span>
                            {pm.popular && <span className="payment-badge-popular">Most Popular</span>}
                          </div>
                          <div style={{ marginLeft: 'auto' }}>
                            <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${paymentMethod === pm.id ? '#F8B03D' : '#ccc'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {paymentMethod === pm.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F8B03D' }} />}
                            </div>
                          </div>
                        </div>
                        {paymentMethod === pm.id && pm.number && (
                          <div className="payment-instruction">
                            📱 Send payment to: <strong>{pm.number}</strong><br />
                            Reference: <strong>Your phone number</strong><br />
                            <span style={{ color: 'var(--gray-600)', fontSize: 12 }}>After sending, confirm your order below</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-outline-navy" onClick={() => setStep(1)}>← Back</button>
                    <button className="btn btn-amber btn-full" onClick={() => { setStep(3); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Review Order →</button>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div>
                  <div className="checkout-section">
                    <h2 className="checkout-section-title">✅ Review Your Order</h2>
                    <div style={{ marginBottom: 20 }}>
                      <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>Delivery Address</p>
                      <p style={{ color: 'var(--gray-600)', lineHeight: 1.7 }}>
                        {delivery.name} · {delivery.phone}<br />
                        {delivery.street}, {delivery.area}, {delivery.city}, {delivery.division}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>Payment Method</p>
                      <p style={{ color: 'var(--gray-600)' }}>
                        {PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.icon}&nbsp;
                        {PAYMENT_METHODS.find((p) => p.id === paymentMethod)?.label}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-outline-navy" onClick={() => setStep(2)}>← Back</button>
                    <button
                      className={`btn btn-amber btn-full btn-lg ${loading ? 'btn-loading' : ''}`}
                      onClick={handlePlaceOrder}
                      disabled={loading}
                    >
                      {loading ? 'Placing Order...' : '🎉 Confirm Order'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <OrderSummaryCard />
          </div>
        </div>
      </div>
    </>
  )
}
