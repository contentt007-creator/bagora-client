import { Link, useNavigate } from 'react-router-dom'
import { AiOutlineClose } from 'react-icons/ai'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatPrice'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, totalItems, subtotal } = useCart()
  const navigate = useNavigate()

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`} role="dialog" aria-label="Shopping cart">
        <div className="cart-drawer-header">
          <span className="cart-drawer-title">Your Cart ({totalItems})</span>
          <button className="cart-drawer-close" onClick={() => setIsOpen(false)}>
            <AiOutlineClose />
          </button>
        </div>

        <div className="cart-drawer-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍</div>
              <p className="cart-empty-text">Your cart is empty</p>
              <p className="cart-empty-sub">Let's fix that!</p>
              <br />
              <button className="btn btn-amber" onClick={() => { setIsOpen(false); navigate('/shop') }}>
                Shop Now
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item._id}-${item.color}`} className="cart-item">
                <img src={item.images?.[0]} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  {item.color && <p className="cart-item-variant">Color: {item.color}</p>}
                  <p className="cart-item-price">
                    {formatPrice((item.discountPrice || item.price) * item.qty)}
                  </p>
                  <div className="cart-item-actions">
                    <div className="qty-stepper">
                      <button className="qty-btn" onClick={() => updateQty(item._id, item.color, item.qty - 1)}>−</button>
                      <span className="qty-num">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item._id, item.color, item.qty + 1)}>+</button>
                    </div>
                    <button className="cart-item-remove" onClick={() => removeFromCart(item._id, item.color)}>
                      <AiOutlineClose />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span className="cart-subtotal-price">{formatPrice(subtotal)}</span>
            </div>
            <button
              className="btn btn-amber btn-full btn-lg"
              onClick={() => { setIsOpen(false); navigate('/checkout') }}
            >
              Proceed to Checkout →
            </button>
            <br />
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                style={{ color: '#F8B03D', fontSize: 14, fontWeight: 600 }}
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
