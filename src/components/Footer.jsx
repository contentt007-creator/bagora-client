import { Link } from 'react-router-dom'
import { AiFillFacebook, AiFillInstagram, AiFillYoutube } from 'react-icons/ai'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 12 }}>
              <span className="logo-bag" style={{ color: '#fff', fontFamily: 'Poppins', fontWeight: 900, fontSize: 28 }}>Bag</span>
              <span className="logo-ora" style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: 28, color: '#F8B03D', fontStyle: 'italic' }}>ora</span>
            </Link>
            <p className="footer-tagline">
              "Not just a bag, a lifestyle."<br />
              Fashion meets function. Empower people to carry their world with comfort, confidence, and style.
            </p>
            <div className="footer-socials">
              <a href="https://facebook.com/bagora" className="footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <AiFillFacebook />
              </a>
              <a href="https://instagram.com/bagora" className="footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <AiFillInstagram />
              </a>
              <a href="https://youtube.com/bagora" className="footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <AiFillYoutube />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <p className="footer-col-title">Quick Links</p>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/shop">Shop All Bags</Link>
              <Link to="/shop?sort=newest">New Arrivals</Link>
              <Link to="/shop?minPrice=0&maxPrice=1500">Sale</Link>
              <Link to="/profile">Track Order</Link>
              <Link to="/">About Us</Link>
            </div>
          </div>

          {/* Col 3: Categories */}
          <div>
            <p className="footer-col-title">Categories</p>
            <div className="footer-links">
              <Link to="/shop?category=backpack">Backpacks</Link>
              <Link to="/shop?category=laptop-bag">Laptop Bags</Link>
              <Link to="/shop?category=handbag">Handbags</Link>
              <Link to="/shop?category=travel-bag">Travel Bags</Link>
              <Link to="/shop?category=school-bag">School Bags</Link>
              <Link to="/shop?category=wallet">Wallets</Link>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div>
            <p className="footer-col-title">Contact & Support</p>
            <div className="footer-contact-item">
              <span>📍</span>
              <span>Dhanmondi, Dhaka, Bangladesh</span>
            </div>
            <div className="footer-contact-item">
              <span>📞</span>
              <span>+880-1700-000000</span>
            </div>
            <div className="footer-contact-item">
              <span>📧</span>
              <span>hello@bagora.com.bd</span>
            </div>
            <div className="footer-contact-item">
              <span>💬</span>
              <span>WhatsApp: 01700-000000</span>
            </div>
            <div className="footer-contact-item">
              <span>🕐</span>
              <span>Sat–Thu, 9AM–9PM</span>
            </div>

            <div style={{ marginTop: 20 }}>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 8, fontFamily: 'Poppins', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Delivery Info</p>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 1.7 }}>
                ঢাকা: আজকেই পাবেন<br />
                Outside Dhaka: 2-3 দিন
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-text">
            © 2024 Bagora. All rights reserved. &nbsp;|&nbsp;
            <a href="#" style={{ color: 'rgba(255,255,255,0.5)' }}>Privacy Policy</a> &nbsp;|&nbsp;
            <a href="#" style={{ color: 'rgba(255,255,255,0.5)' }}>Terms of Service</a>
          </p>
          <div className="footer-payment-icons">
            <span className="payment-badge">bKash</span>
            <span className="payment-badge">Nagad</span>
            <span className="payment-badge">Rocket</span>
            <span className="payment-badge">Visa</span>
            <span className="payment-badge">Mastercard</span>
            <span className="payment-badge">COD</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
