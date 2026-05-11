import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: '▦' },
  { to: '/admin/products', label: 'Products', icon: '🛍' },
  { to: '/admin/orders', label: 'Orders', icon: '📦' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-logo">Bag<span>ora</span></span>
          <span className="admin-brand-tag">Admin</span>
        </div>

        <nav className="admin-nav">
          {NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin'}
              className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}
            >
              <span className="admin-nav-icon">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <a href="/" className="admin-nav-item" target="_blank" rel="noopener noreferrer">
            <span className="admin-nav-icon">🛒</span> View Store
          </a>
          <button className="admin-nav-item admin-logout-btn" onClick={handleLogout}>
            <span className="admin-nav-icon">↩</span> Logout
          </button>
          <div className="admin-user-chip">
            <div className="admin-user-avatar">{user?.name?.[0] || 'A'}</div>
            <div>
              <div className="admin-user-name">{user?.name}</div>
              <div className="admin-user-role">Administrator</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  )
}
