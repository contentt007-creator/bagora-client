import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-toastify'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back! 👋')
      navigate('/' + redirect.replace(/^\//, ''))
    } catch (err) {
      toast.error(err || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEOHead title="Login | Bagora Bangladesh" description="Login to your Bagora account to track orders and manage your wishlist." />
      <div className="auth-page">
        <div className="auth-card">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <span style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: 32, color: 'var(--navy)' }}>Bag</span>
            <span style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: 32, color: 'var(--amber)', fontStyle: 'italic' }}>ora</span>
          </div>
          <h1 className="auth-title">Welcome Back 👋</h1>
          <p className="auth-sub">Login to your Bagora account</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="hello@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-control" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            </div>
            <button type="submit" className={`btn btn-amber btn-full btn-lg ${loading ? 'btn-loading' : ''}`} disabled={loading} style={{ marginTop: 8 }}>
              {loading ? 'Logging in...' : 'Login →'}
            </button>
          </form>

          <div style={{ background: 'var(--gray-100)', borderRadius: 8, padding: '14px 16px', marginTop: 20, fontSize: 13, color: 'var(--gray-600)' }}>
            <strong>Demo Admin:</strong> admin@bagora.com.bd / admin123
          </div>

          <div className="auth-footer">
            Don't have an account? <Link to={`/register?redirect=${redirect}`}>Create one →</Link>
          </div>
        </div>
      </div>
    </>
  )
}
