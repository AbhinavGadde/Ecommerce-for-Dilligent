import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ product, onQuickAdd }) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product, 1)
    if (typeof onQuickAdd === 'function') {
      onQuickAdd()
    }
  }

  return (
    <article className="product-card">
      <Link to={`/products/${product._id ?? product.id}`} className="product-card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-card__body">
        <h3 className="product-card__title">
          <Link to={`/products/${product._id ?? product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-card__description">{product.shortDescription ?? product.description}</p>
        <div className="product-card__footer">
          <span className="product-card__price">${Number(product.price).toFixed(2)}</span>
          <button type="button" onClick={handleAddToCart} className="product-card__cta">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard

