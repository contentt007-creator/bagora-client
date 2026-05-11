import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../../utils/api'

export default function AdminUsers() {
  const [page, setPage] = useState(1)

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page],
    queryFn: () => api.get(`/admin/users?page=${page}&limit=20`).then(r => r.data),
  })

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Users</h1>
          <span className="admin-page-sub">{data?.total || 0} registered users</span>
        </div>
      </div>

      <div className="admin-card">
        {isLoading ? (
          <div className="admin-loading"><div className="spinner" /></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Avatar</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {data?.users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div className="admin-user-avatar" style={{ width: 36, height: 36, fontSize: 14 }}>
                      {u.name?.[0]?.toUpperCase() || '?'}
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ color: '#555' }}>{u.email}</td>
                  <td>{u.phone || '—'}</td>
                  <td style={{ fontSize: 13 }}>{new Date(u.createdAt).toLocaleDateString('en-BD')}</td>
                  <td>
                    <span className={`admin-badge ${u.isAdmin ? 'admin-badge-amber' : 'admin-badge-navy'}`}>
                      {u.isAdmin ? 'Admin' : 'Customer'}
                    </span>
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
    </div>
  )
}
