import { Link } from 'react-router-dom'
import Slider from 'react-slick'
import SEOHead from '../components/SEOHead'
import HeroBanner from '../components/HeroBanner'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

const TESTIMONIALS = [
  {
    text: '"এই ব্যাগটা সত্যিই দুর্দান্ত! অফিসে সবাই জিজ্ঞেস করে কোথায় কিনেছি।"',
    author: 'Rahim Uddin',
    location: 'Dhanmondi, Dhaka',
    rating: 5,
  },
  {
    text: '"The quality is amazing for the price. My laptop fits perfectly and the anti-theft feature gives me peace of mind."',
    author: 'Sadia Islam',
    location: 'GEC Circle, Chittagong',
    rating: 5,
  },
  {
    text: '"দেখতে যেমন সুন্দর, টেকসইও তেমনি। আমার মেয়ের জন্য স্কুল ব্যাগ কিনেছিলাম, সে অনেক খুশি।"',
    author: 'Kamal Hossain',
    location: 'Zindabazar, Sylhet',
    rating: 5,
  },
  {
    text: '"Fast delivery, great packaging, and the bag looks even better in person. Will order again!"',
    author: 'Nusrat Jahan',
    location: 'Uttara, Dhaka',
    rating: 5,
  },
  {
    text: '"Bagora-র ট্রলি ব্যাগটা দারুণ। ভ্রমণে অনেক কাজে লেগেছে। দাম একদম সাশ্রয়ী।"',
    author: 'Arif Billah',
    location: 'Nasirabad, Chittagong',
    rating: 5,
  },
]

const carouselSettings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 3 } },
    { breakpoint: 768, settings: { slidesToShow: 2 } },
    { breakpoint: 480, settings: { slidesToShow: 1 } },
  ],
}

const reviewSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  pauseOnHover: true,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 640, settings: { slidesToShow: 1 } },
  ],
}

export default function HomePage() {
  const { data, isLoading } = useProducts({ limit: 33 })
  const products = data?.products || []

  return (
    <>
      <SEOHead
        title="Bagora | বাংলাদেশের সেরা ব্যাগের দোকান | Best Bags in Bangladesh"
        description="Bagora - Bangladesh's best lifestyle bag brand. Backpacks, laptop bags, handbags & more. Same-day delivery in Dhaka."
      />

      {/* ── Hero ── */}
      <HeroBanner />

      {/* ── Bag Carousel ── */}
      <section style={{ padding: '64px 0', background: 'var(--gray-100)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop Our Collection</h2>
            <div className="section-title-underline" />
            <p className="section-subtitle">33 styles across 10 categories — there's a Bagora bag for every journey</p>
          </div>

          {isLoading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i}>
                  <div className="skeleton" style={{ height: 260, borderRadius: 12, marginBottom: 12 }} />
                  <div className="skeleton skeleton-line w-3-4" />
                  <div className="skeleton skeleton-line w-1-2" style={{ marginTop: 8 }} />
                </div>
              ))}
            </div>
          ) : (
            <div className="bag-carousel">
              <Slider {...carouselSettings}>
                {products.map((p) => (
                  <div key={p._id} style={{ padding: '0 10px' }}>
                    <ProductCard product={p} />
                  </div>
                ))}
              </Slider>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/shop" className="btn btn-amber btn-lg">
              Browse All Bags →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section style={{ padding: '64px 0', background: 'var(--navy)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" style={{ color: 'var(--white)' }}>What Customers Say ❤️</h2>
            <div className="section-title-underline" />
          </div>

          <div className="review-carousel">
            <Slider {...reviewSettings}>
              {TESTIMONIALS.map((t, i) => (
                <div key={i} style={{ padding: '0 12px' }}>
                  <div className="testimonial-card" style={{ height: '100%' }}>
                    <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <span key={j} style={{ color: 'var(--amber)', fontSize: 18 }}>★</span>
                      ))}
                    </div>
                    <p className="testimonial-text">{t.text}</p>
                    <p className="testimonial-author">— {t.author}</p>
                    <p className="testimonial-location">{t.location}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="newsletter">
        <div className="container">
          <h2 className="section-title">Stay in the Loop 📧</h2>
          <div className="section-title-underline" style={{ margin: '12px auto' }} />
          <p className="section-subtitle">Get exclusive deals and new arrivals straight to your inbox</p>
          <form
            className="newsletter-form"
            onSubmit={(e) => { e.preventDefault(); e.target.reset(); alert('Thank you for subscribing! 🎉') }}
          >
            <input type="email" placeholder="আপনার ইমেইল লিখুন... Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  )
}
