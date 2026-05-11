import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../../utils/api'
import { formatPrice } from '../../utils/formatPrice'

const CATEGORIES = ['backpack','laptop-bag','handbag','tote-bag','office-bag','school-bag','sling-bag','travel-bag','clutch','wallet']

const EMPTY = {
  name: '', price: '', discountPrice: '', category: 'backpack',
  description: '', shortDescription: '', stock: '', sku: '',
  colors: '', material: '', images: '',
}

function ProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(
    product
      ? { ...product, colors: product.colors?.join(', ') || '', images: product.images?.join('\n') || '' }
      : EMPTY
  )
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
      stock: Number(form.stock),
      colors: form.colors.split(',').map(s => s.trim()).filter(Boolean),
      images: form.images.split('\n').map(s => s.trim()).filter(Boolean),
    })
  }

  return (
    <div className="admin-modal-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h2>{product ? 'Edit Product' : 'Add Product'}</h2>
          <button className="admin-modal-close" onClick={onClose}>✕</button>
        </div>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-row">
            <label>Name *</label>
            <input required value={form.name} onChange={e => set('name', e.target.value)} />
          </div>
          <div className="admin-form-row2">
            <div className="admin-form-row">
              <label>Price (৳) *</label>
              <input type="number" required value={form.price} onChange={e => set('price', e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Discount Price (৳)</label>
              <input type="number" value={form.discountPrice} onChange={e => set('discountPrice', e.target.value)} />
            </div>
          </div>
          <div className="admin-form-row2">
            <div className="admin-form-row">
              <label>Category *</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="admin-form-row">
              <label>Stock *</label>
              <input type="number" required value={form.stock} onChange={e => set('stock', e.target.value)} />
            </div>
          </div>
          <div className="admin-form-row2">
            <div className="admin-form-row">
              <label>SKU</label>
              <input value={form.sku} onChange={e => set('sku', e.target.value)} />
            </div>
            <div className="admin-form-row">
              <label>Material</label>
              <input value={form.material} onChange={e => set('material', e.target.value)} />
            </div>
          </div>
          <div className="admin-form-row">
            <label>Colors (comma-separated)</label>
            <input value={form.colors} onChange={e => set('colors', e.target.value)} placeholder="Black, Navy, Red" />
          </div>
          <div className="admin-form-row">
            <label>Image URLs (one per line)</label>
            <textarea rows={3} value={form.images} onChange={e => set('images', e.target.value)} />
          </div>
          <div className="admin-form-row">
            <label>Short Description</label>
            <input value={form.shortDescription} onChange={e => set('shortDescription', e.target.value)} />
          </div>
          <div className="admin-form-row">
            <label>Description</label>
            <textarea rows={4} value={form.description} onChange={e => set('description', e.target.value)} />
          </div>
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="admin-btn-primary">{product ? 'Save Changes' : 'Create Product'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function AdminProducts() {
  const qc = useQueryClient()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null) // null | 'add' | product object

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', page, search],
    queryFn: () => api.get(`/admin/products?page=${page}&limit=20&search=${search}`).then(r => r.data),
  })

  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-products'] })

  const createMut = useMutation({
    mutationFn: body => api.post('/admin/products', body),
    onSuccess: () => { invalidate(); setModal(null) },
  })
  const updateMut = useMutation({
    mutationFn: ({ id, ...body }) => api.put(`/admin/products/${id}`, body),
    onSuccess: () => { invalidate(); setModal(null) },
  })
  const deleteMut = useMutation({
    mutationFn: id => api.delete(`/admin/products/${id}`),
    onSuccess: invalidate,
  })

  const handleSave = (form) => {
    if (modal === 'add') createMut.mutate(form)
    else updateMut.mutate({ id: modal._id, ...form })
  }

  const handleDelete = (p) => {
    if (window.confirm(`Delete "${p.name}"?`)) deleteMut.mutate(p._id)
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Products</h1>
          <span className="admin-page-sub">{data?.total || 0} total products</span>
        </div>
        <button className="admin-btn-primary" onClick={() => setModal('add')}>+ Add Product</button>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <input
            className="admin-search"
            placeholder="Search by name or SKU…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
          />
        </div>

        {isLoading ? (
          <div className="admin-loading"><div className="spinner" /></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.products.map(p => (
                <tr key={p._id}>
                  <td>
                    <img
                      src={p.images?.[0]}
                      alt={p.name}
                      style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }}
                    />
                  </td>
                  <td style={{ fontWeight: 600, maxWidth: 200 }}>{p.name}</td>
                  <td><span className="admin-mono">{p.sku}</span></td>
                  <td><span className="admin-badge admin-badge-navy">{p.category}</span></td>
                  <td>
                    {p.discountPrice ? (
                      <span>{formatPrice(p.discountPrice)} <s style={{ color: '#999', fontSize: 12 }}>{formatPrice(p.price)}</s></span>
                    ) : formatPrice(p.price)}
                  </td>
                  <td>
                    <span className="admin-badge" style={p.stock < 10 ? { background: '#FEE2E2', color: '#EF4444' } : { background: '#DCFCE7', color: '#16A34A' }}>
                      {p.stock}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="admin-btn-sm" onClick={() => setModal(p)}>Edit</button>
                      <button className="admin-btn-sm admin-btn-danger" onClick={() => handleDelete(p)}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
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

      {modal && (
        <ProductModal
          product={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
