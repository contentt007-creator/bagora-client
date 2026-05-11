import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/formatPrice'
import api from '../utils/api'
import { toast } from 'react-toastify'

const DIVISIONS = ['Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Sylhet', 'Barisal', 'Rangpur', 'Mymensingh']

export default function ProfilePage() {
  const { user, logout, updateUser } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [orders, setOrders] = useState([])
  const [loadingOrders, setLoadingOrders] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    password: '',
    street: user?.address?.street || '',
    area: user?.address?.area || '',
    city: user?.address?.city || '',
    division: user?.address?.division || 'Dhaka',
  })

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user, navigate])

  useEffect(() => {
    if (tab === 'orders') {
      setLoadingOrders(true)
      api.get('/orders/my-orders').then(({ data }) => setOrders(data)).finally(() => setLoadingOrders(false))
    }
  }, [tab])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await api.put('/users/profile', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password || undefined,
        address: { street: form.street, area: form.area, city: form.city, division: form.division },
      })
      updateUser(data)
      toast.success('Profile updated! ✅')
    } catch (err) {
      toast.error(err || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (!user) return null

  const statusClass = (s) => `order-status status-${s}`

  return (
    <>
      <SEOHead title="My Profile | Bagora" description="Manage your Bagora account, orders, and delivery addresses." />
      <div className="profile-page">
        <div className="container">
          <div className="profile-grid">
            {/* Sidebar */}
            <div className="profile-sidebar">
              <div className="profile-avatar">{user.name?.charAt(0).toUpperCase()}</div>
              <p className="profile-name">{user.name}</p>
              <p className="profile-email">{user.email}</p>
              <nav className="profile-nav">
                {[
                  { id: 'profile', icon: '👤', label: 'My Profile' },
                  { id: 'orders', icon: '📦', label: 'My Orders' },
                  { id: 'address', icon: '📍', label: 'Addresses' },
                ].map((item) => (
                  <button key={item.id} className={`profile-nav-btn ${tab === item.id ? 'active' : ''}`} onClick={() => setTab(item.id)}>
                    <span>{item.icon}</span> {item.label}
                  </button>
                ))}
                <button className="profile-nav-btn" onClick={() => { logout(); navigate('/') }} style={{ color: '#e53e3e', marginTop: 8 }}>
                  <span>🚪</span> Logout
                </button>
              </nav>
            </div>

            {/* Main Content */}
            <div>
              {(tab === 'profile' || tab === 'address') && (
                <div className="checkout-section">
                  <h2 className="checkout-section-title">
                    {tab === 'profile' ? '👤 Personal Information' : '📍 Delivery Address'}
                  </h2>
                  <form onSubmit={handleSave}>
                    {tab === 'profile' && (
                      <>
                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Email</label>
                            <input className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">Phone</label>
                            <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01700000000" />
                          </div>
                          <div className="form-group">
                            <label className="form-label">New Password (leave blank to keep)</label>
                            <input className="form-control" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
                          </div>
                        </div>
                      </>
                    )}
                    {tab === 'address' && (
                      <>
                        <div className="form-group">
                          <label className="form-label">Street Address</label>
                          <input className="form-control" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} placeholder="House #, Road #, Block" />
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">Area / Thana</label>
                            <input className="form-control" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} placeholder="Dhanmondi, Gulshan..." />
                          </div>
                          <div className="form-group">
                            <label className="form-label">City</label>
                            <input className="form-control" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                          </div>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Division</label>
                          <select className="form-control" value={form.division} onChange={(e) => setForm({ ...form, division: e.target.value })}>
                            {DIVISIONS.map((d) => <option key={d}>{d}</option>)}
                          </select>
                        </div>
                      </>
                    )}
                    <button type="submit" className={`btn btn-amber ${saving ? 'btn-loading' : ''}`} disabled={saving}>
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </form>
                </div>
              )}

              {tab === 'orders' && (
                <div>
                  <h2 className="section-title" style={{ marginBottom: 24 }}>📦 My Orders</h2>
                  {loadingOrders ? (
                    <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }} /></div>
                  ) : orders.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state-icon">📦</div>
                      <p className="empty-state-title">No orders yet</p>
                      <p className="empty-state-text">Start shopping to see your orders here</p>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div key={order._id} className="order-card">
                        <div className="order-card-header">
                          <div>
                            <p className="order-number">{order.orderNumber}</p>
                            <p style={{ fontSize: 12, color: 'var(--gray-600)', marginTop: 2 }}>
                              {new Date(order.createdAt).toLocaleDateString('en-BD')} · {order.orderItems.length} item(s)
                            </p>
                          </div>
                          <span className={statusClass(order.status)}>{order.status}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                          {order.orderItems.slice(0, 3).map((item, i) => (
                            <img key={i} src={item.image} alt={item.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                          ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--amber)' }}>{formatPrice(order.totalPrice)}</span>
                          <span style={{ fontSize: 12, color: 'var(--gray-600)' }}>{order.paymentMethod}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
