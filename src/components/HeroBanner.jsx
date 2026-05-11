import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return (
    <section className="hero">
      <div className="hero-decorative-circles" />
      <div className="hero-decorative-circles-2" />

      <div className="hero-content">
        <span className="hero-label">✦ New Collection 2024</span>
        <h1 className="hero-title">Carry Your World</h1>
        <span className="hero-title-accent">With Style & Confidence</span>
        <p className="hero-body">
          Discover Bangladesh's favorite lifestyle bag brand. From classrooms to boardrooms — we've got the perfect bag for every journey.
        </p>
        <div className="hero-btns">
          <Link to="/shop" className="btn-primary">
            Shop Now →
          </Link>
          <Link to="/shop?sort=newest" className="btn-outline-white">
            View New Arrivals
          </Link>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">10K+</div>
            <div className="hero-stat-label">Happy Customers</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">33+</div>
            <div className="hero-stat-label">Bag Styles</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">৳299</div>
            <div className="hero-stat-label">Starting From</div>
          </div>
        </div>
      </div>

      {/* Hero bag image */}
      <div className="hero-image-wrap">
        <img
          src="https://loremflickr.com/520/600/handbag,backpack?lock=42"
          alt="Bagora lifestyle bag"
          className="hero-bag-img"
        />
        <div className="hero-image-badge">
          <span>New</span>
          <span>2025</span>
        </div>
      </div>
    </section>
  )
}
