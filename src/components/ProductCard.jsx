import { Link } from 'react-router-dom'
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai'
import ReviewStars from './ReviewStars'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice, calcDiscount } from '../utils/formatPrice'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toggle, isWishlisted } = useWishlist()
  const wishlisted = isWishlisted(product._id)

  const displayPrice = product.discountPrice || product.price
  const pct = product.discountPrice ? calcDiscount(product.price, product.discountPrice) : null

  return (
    <div className="product-card">
      <div className="card-image-wrapper">
        <Link to={`/shop/${product.slug}`}>
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="img-primary"
            loading="lazy"
            width="300"
            height="260"
          />
          {product.images?.[1] && (
            <img
              src={product.images[1]}
              alt={product.name}
              className="img-hover"
              loading="lazy"
              width="300"
              height="260"
            />
          )}
        </Link>

        <div className="card-badges">
          {product.isNewArrival && <span className="badge badge-new">NEW</span>}
          {product.discountPrice && <span className="badge badge-sale">SALE</span>}
          {product.isBestSeller && <span className="badge badge-hot">🔥 HOT</span>}
        </div>

        <button
          className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => toggle(product._id)}
          aria-label="Toggle wishlist"
        >
          {wishlisted ? <AiFillHeart color="#e53e3e" /> : <AiOutlineHeart />}
        </button>

        <button
          className="quick-add-btn"
          onClick={() => addToCart(product, 1, product.colors?.[0] || '')}
        >
          Add to Cart
        </button>
      </div>

      <div className="card-info">
        <span className="card-category">{product.category?.replace(/-/g, ' ')}</span>
        <Link to={`/shop/${product.slug}`}>
          <h3 className="card-name">{product.name}</h3>
        </Link>
        <ReviewStars rating={product.rating} count={product.numReviews} size={13} />
        <div className="card-price">
          {product.discountPrice ? (
            <>
              <span className="price-sale">{formatPrice(product.discountPrice)}</span>
              <span className="price-original">{formatPrice(product.price)}</span>
              {pct && <span className="discount-pct">{pct}% OFF</span>}
            </>
          ) : (
            <span className="price">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </div>
  )
}
