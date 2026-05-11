import { useParams, Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'

export default function OrderSuccessPage() {
  const { id } = useParams()

  return (
    <>
      <SEOHead title="Order Confirmed! | Bagora" description="Your Bagora order has been placed successfully." />
      <div className="order-success">
        <div className="order-success-card">
          <div className="order-success-icon">🎉</div>
          <h1 className="order-success-title">Order Confirmed!</h1>
          <p className="order-success-sub">
            Thank you for shopping with Bagora! Your order has been received and is being processed.
            You'll receive an update shortly.
          </p>
          <div className="order-success-number">
            <strong>Order ID: {id?.slice(-8).toUpperCase()}</strong>
          </div>
          <p style={{ color: 'var(--gray-600)', marginBottom: 32, fontSize: 15 }}>
            🚚 ঢাকা সিটি: আজকেই পাবেন | Outside Dhaka: 2-3 business days
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/profile" className="btn btn-navy">View My Orders</Link>
            <Link to="/shop" className="btn btn-amber">Continue Shopping →</Link>
          </div>
          <div style={{ marginTop: 32, padding: '16px 24px', background: 'var(--lavender)', borderRadius: 12 }}>
            <p style={{ fontSize: 14, color: 'var(--navy)', fontWeight: 600 }}>Need help? 💬</p>
            <p style={{ fontSize: 13, color: 'var(--gray-600)', marginTop: 4 }}>
              WhatsApp: <a href="https://wa.me/8801700000000" style={{ color: '#25D366', fontWeight: 600 }}>01700-000000</a>
              &nbsp;|&nbsp; Sat–Thu, 9AM–9PM
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
