import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../utils/api'
import { formatPrice } from '../../utils/formatPrice'

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_COLOR = {
  pending: '#F8B03D',
  confirmed: '#3B82F6',
  processing: '#8B5CF6',
  shipped: '#06B6D4',
  delivered: '#22C55E',
  cancelled: '#EF4444',
}

function OrderDetailModal({ order, onClose, onStatusChange }) {
  const [status, setStatus] = useState(order.status)

  return (
    <div className="admin-modal-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h2>Order {order.orderNumber}</h2>
          <button className="admin-modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="admin-order-detail">
          <div className="admin-order-section">
            <h3>Customer</h3>
            <p><strong>{order.user?.name}</strong></p>
            <p>{order.user?.email}</p>
            <p>{order.user?.phone}</p>
          </div>

          <div className="admin-order-section">
            <h3>Shipping Address</h3>
            <p>{order.shippingAddress?.name}</p>
            <p>{order.shippingAddress?.phone}</p>
            <p>{order.shippingAddress?.street}, {order.shippingAddress?.area}</p>
            <p>{order.shippingAddress?.city}, {order.shippingAddress?.division}</p>
          </div>

          <div className="admin-order-section" style={{ gridColumn: '1 / -1' }}>
            <h3>Items</h3>
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Color</th><th>Qty</th><th>Price</th></tr></thead>
              <tbody>
                {order.orderItems.map((item, i) => (
                  <tr key={i}>
                    <td>{item.name}</td>
                    <td>{item.color || '—'}</td>
                    <td>{item.qty}</td>
                    <td>{formatPrice(item.price * item.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="admin-order-section">
            <h3>Payment</h3>
            <p><strong>{order.paymentMethod}</strong></p>
            <p>Items: {formatPrice(order.itemsPrice)}</p>
            <p>Shipping: {formatPrice(order.shippingPrice)}</p>
            <p style={{ fontWeight: 700 }}>Total: {formatPrice(order.totalPrice)}</p>
          </div>

          <div className="admin-order-section">
            <h3>Update Status</h3>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              style={{ marginBottom: 12, width: '100%' }}
              className="admin-select"
            >
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button
              className="admin-btn-primary"
              style={{ width: '100%' }}
              onClick={() => onStatusChange(order._id, status)}
            >
              Save Status
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminOrders() {
  const qc = useQueryClient()
  const [page, setPage] = useState(1)
  const [filterStatus, setFilterStatus] = useState('')
  const [selected, setSelected] = useState(null)

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', page, filterStatus],
    queryFn: () =>
      api.get(`/admin/orders?page=${page}&limit=20${filterStatus ? `&status=${filterStatus}` : ''}`).then(r => r.data),
  })

  const statusMut = useMutation({
    mutationFn: ({ id, status }) => api.put(`/admin/orders/${id}/status`, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-orders'] })
      setSelected(null)
    },
  })

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Orders</h1>
          <span className="admin-page-sub">{data?.total || 0} total orders</span>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <select
            className="admin-select"
            value={filterStatus}
            onChange={e => { setFilterStatus(e.target.value); setPage(1) }}
          >
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {isLoading ? (
          <div className="admin-loading"><div className="spinner" /></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.orders.map(o => (
                <tr key={o._id}>
                  <td><span className="admin-mono">{o.orderNumber}</span></td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{o.user?.name || '—'}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{o.user?.email}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{new Date(o.createdAt).toLocaleDateString('en-BD')}</td>
                  <td><span className="admin-badge admin-badge-navy">{o.paymentMethod}</span></td>
                  <td style={{ fontWeight: 600 }}>{formatPrice(o.totalPrice)}</td>
                  <td>
                    <span className="admin-badge" style={{ background: STATUS_COLOR[o.status] + '22', color: STATUS_COLOR[o.status] }}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <button className="admin-btn-sm" onClick={() => setSelected(o)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {data?.pages > 1 && (
          <div className="admin-pagination">
            {Array.from({ length: data.pages }, (_, i) => (
              <button
                key={i}
                className={`admin-page-btn${page === i + 1 ? ' active' : ''}`}
                onClick={() => setPage(i + 1)}
              >{i + 1}</button>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <OrderDetailModal
          order={selected}
          onClose={() => setSelected(null)}
          onStatusChange={(id, status) => statusMut.mutate({ id, status })}
        />
      )}
    </div>
  )
}
