import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-toastify'

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return toast.error('Passwords do not match')
    setLoading(true)
    try {
      await register(form.name, form.email, form.password, form.phone)
      toast.success('Account created! Welcome to Bagora 🎉')
      navigate('/' + redirect.replace(/^\//, ''))
    } catch (err) {
      toast.error(err || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEOHead title="Create Account | Bagora Bangladesh" description="Create your Bagora account to shop Bangladesh's best bags online." />
      <div className="auth-page">
        <div className="auth-card">
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <span style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: 32, color: 'var(--navy)' }}>Bag</span>
            <span style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: 32, color: 'var(--amber)', fontStyle: 'italic' }}>ora</span>
          </div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-sub">Join thousands of happy Bagora shoppers</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-control" value={form.name} onChange={update('name')} required placeholder="Your full name" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input className="form-control" type="email" value={form.email} onChange={update('email')} required placeholder="hello@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Phone (01XXXXXXXXX)</label>
              <input className="form-control" type="tel" value={form.phone} onChange={update('phone')} placeholder="01700000000" pattern="01[0-9]{9}" />
            </div>
            <div className="form-group">
              <label className="form-label">Password *</label>
              <input className="form-control" type="password" value={form.password} onChange={update('password')} required minLength={6} placeholder="Min. 6 characters" />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <input className="form-control" type="password" value={form.confirm} onChange={update('confirm')} required placeholder="Repeat password" />
            </div>
            <button type="submit" className={`btn btn-amber btn-full btn-lg ${loading ? 'btn-loading' : ''}`} disabled={loading} style={{ marginTop: 8 }}>
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>
          <div className="auth-footer">
            Already have an account? <Link to={`/login?redirect=${redirect}`}>Login →</Link>
          </div>
        </div>
      </div>
    </>
  )
}
