import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AiOutlineShoppingCart, AiOutlineHeart, AiOutlineUser, AiOutlineMenu, AiOutlineClose, AiOutlineHome, AiOutlineSearch } from 'react-icons/ai'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import SearchBar from './SearchBar'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems, setIsOpen } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        🚚 ঢাকায় ৳999+ অর্ডারে ফ্রি ডেলিভারি &nbsp;|&nbsp; Free delivery on ৳999+ orders in Dhaka
      </div>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div>
            <span className="logo-bag">Bag</span><span className="logo-ora">ora</span>
            <span className="logo-underline" />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="navbar-links">
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/shop?category=backpack">Backpacks</NavLink>
          <NavLink to="/shop?sort=newest">New Arrivals</NavLink>
          <NavLink to="/shop?minPrice=0&maxPrice=1500">Sale</NavLink>
        </div>

        {/* Search */}
        <SearchBar />

        {/* Action Icons */}
        <div className="navbar-actions">
          <button className="navbar-icon-btn" onClick={() => navigate('/wishlist')} title="Wishlist">
            <AiOutlineHeart />
          </button>

          <button className="navbar-icon-btn" onClick={() => setIsOpen(true)} title="Cart">
            <AiOutlineShoppingCart />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>

          {user ? (
            <button className="navbar-icon-btn" onClick={() => navigate('/profile')} title={user.name}>
              <AiOutlineUser />
            </button>
          ) : (
            <button
              className="navbar-icon-btn"
              onClick={() => navigate('/login')}
              title="Login"
              style={{ background: 'rgba(248,176,61,0.2)', color: '#F8B03D', borderRadius: 8, padding: '6px 14px', fontSize: 14, fontFamily: 'Poppins', fontWeight: 600 }}
            >
              Login
            </button>
          )}

          <button className="navbar-hamburger" onClick={() => setMenuOpen(true)}>
            <AiOutlineMenu />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-bag">Bag</span><span className="logo-ora">ora</span>
          </Link>
          <button className="mobile-menu-close" onClick={() => setMenuOpen(false)}>
            <AiOutlineClose />
          </button>
        </div>
        <div className="mobile-menu-links">
          {[
            { to: '/', label: '🏠 Home' },
            { to: '/shop', label: '🛍 All Bags' },
            { to: '/shop?category=backpack', label: '🎒 Backpacks' },
            { to: '/shop?category=laptop-bag', label: '💼 Laptop Bags' },
            { to: '/shop?category=handbag', label: '👜 Handbags' },
            { to: '/shop?category=travel-bag', label: '✈️ Travel Bags' },
            { to: '/shop?sort=newest', label: '🆕 New Arrivals' },
            { to: '/wishlist', label: '♡ Wishlist' },
            { to: user ? '/profile' : '/login', label: user ? `👤 ${user.name}` : '👤 Login / Register' },
          ].map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          {user && (
            <button
              onClick={() => { logout(); setMenuOpen(false) }}
              style={{ color: '#F8B03D', fontFamily: 'Poppins', fontSize: 18, fontWeight: 500, padding: '12px 0', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}
            >
              🚪 Logout
            </button>
          )}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav">
        <div className="mobile-bottom-nav-inner">
          <Link to="/" className="mobile-bottom-btn">
            <AiOutlineHome />
            <span>Home</span>
          </Link>
          <Link to="/shop" className="mobile-bottom-btn">
            <span style={{ fontSize: 22 }}>🛍</span>
            <span>Shop</span>
          </Link>
          <Link to="/search" className="mobile-bottom-btn">
            <AiOutlineSearch />
            <span>Search</span>
          </Link>
          <button className="mobile-bottom-btn" onClick={() => setIsOpen(true)}>
            <span style={{ position: 'relative' }}>
              <AiOutlineShoppingCart style={{ fontSize: 22 }} />
              {totalItems > 0 && (
                <span className="cart-badge" style={{ top: -4, right: -4 }}>{totalItems}</span>
              )}
            </span>
            <span>Cart</span>
          </button>
          <Link to={user ? '/profile' : '/login'} className="mobile-bottom-btn">
            <AiOutlineUser />
            <span>Profile</span>
          </Link>
        </div>
      </nav>
    </>
  )
}
