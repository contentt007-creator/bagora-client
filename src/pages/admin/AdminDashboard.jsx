import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import api from '../../utils/api'
import { formatPrice } from '../../utils/formatPrice'

const STATUS_COLOR = {
  pending: '#F8B03D',
  confirmed: '#3B82F6',
  processing: '#8B5CF6',
  shipped: '#06B6D4',
  delivered: '#22C55E',
  cancelled: '#EF4444',
}

function StatCard({ label, value, sub, color }) {
  return (
    <div className="admin-stat-card" style={{ borderTopColor: color }}>
      <div className="admin-stat-value" style={{ color }}>{value}</div>
      <div className="admin-stat-label">{label}</div>
      {sub && <div className="admin-stat-sub">{sub}</div>}
    </div>
  )
}

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => api.get('/admin/dashboard').then(r => r.data),
  })

  if (isLoading || !data) return <div className="admin-loading"><div className="spinner" /></div>

  const { totalOrders, totalProducts, totalUsers, totalRevenue, recentOrders, lowStock, ordersByStatus } = data

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="admin-page-title">Dashboard</h1>
        <span className="admin-page-sub">Welcome back, Admin</span>
      </div>

      {/* Stat cards */}
      <div className="admin-stats-grid">
        <StatCard label="Total Revenue" value={formatPrice(totalRevenue)} color="#F8B03D" sub="All time" />
        <StatCard label="Total Orders" value={totalOrders} color="#3B82F6" sub="All statuses" />
        <StatCard label="Products" value={totalProducts} color="#8B5CF6" sub="In catalogue" />
        <StatCard label="Customers" value={totalUsers} color="#22C55E" sub="Registered" />
      </div>

      <div className="admin-two-col">
        {/* Recent orders */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Recent Orders</h2>
            <Link to="/admin/orders" className="admin-link">View all →</Link>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o._id}>
                  <td><span className="admin-mono">{o.orderNumber}</span></td>
                  <td>{o.user?.name || '—'}</td>
                  <td>{formatPrice(o.totalPrice)}</td>
                  <td>
                    <span className="admin-badge" style={{ background: STATUS_COLOR[o.status] + '22', color: STATUS_COLOR[o.status] }}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-right-col">
          {/* Order breakdown */}
          <div className="admin-card">
            <h2 className="admin-card-title" style={{ marginBottom: 16 }}>Orders by Status</h2>
            {ordersByStatus.map(({ _id, count }) => (
              <div key={_id} className="admin-status-row">
                <span className="admin-badge" style={{ background: STATUS_COLOR[_id] + '22', color: STATUS_COLOR[_id] }}>
                  {_id}
                </span>
                <span className="admin-status-count">{count}</span>
              </div>
            ))}
          </div>

          {/* Low stock */}
          {lowStock.length > 0 && (
            <div className="admin-card admin-card-warn">
              <h2 className="admin-card-title" style={{ marginBottom: 12, color: '#EF4444' }}>⚠ Low Stock</h2>
              {lowStock.map(p => (
                <div key={p._id} className="admin-status-row">
                  <span style={{ fontSize: 13 }}>{p.name}</span>
                  <span className="admin-badge" style={{ background: '#FEE2E2', color: '#EF4444' }}>{p.stock} left</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
