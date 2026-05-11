import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'

export default function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found | Bagora" description="This page doesn't exist. Explore Bagora's bag collection instead." />
      <div className="not-found">
        <div>
          <div className="not-found-code">404</div>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-sub">
            Oops! Looks like this bag got lost in transit. Let's get you back on track.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-navy">Go Home</Link>
            <Link to="/shop" className="btn btn-amber">Shop Bags →</Link>
          </div>
        </div>
      </div>
    </>
  )
}
