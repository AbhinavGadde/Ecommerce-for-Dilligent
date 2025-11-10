import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useProduct } from '../hooks/useProducts'

function ProductDetail({ onCartToggle }) {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    if (!product) return
    addToCart(product, quantity)
    if (typeof onCartToggle === 'function') {
      onCartToggle()
    }
  }

  if (loading) {
    return (
      <div className="product-detail__status">
        <p>Loading product...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="product-detail__status product-detail__status--error">
        <p>We couldn't load this product right now.</p>
        <Link to="/">Return to catalog</Link>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="product-detail__status">
        <p>Product not found.</p>
        <Link to="/">Return to catalog</Link>
      </div>
    )
  }

  return (
    <div className="product-detail">
      <div className="product-detail__gallery">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-detail__info">
        <Link to="/" className="product-detail__back">
          ← Back to products
        </Link>
        <h1>{product.name}</h1>
        <p className="product-detail__price">${Number(product.price).toFixed(2)}</p>
        <p className="product-detail__description">{product.description}</p>

        {product.highlights?.length > 0 && (
          <ul className="product-detail__highlights">
            {product.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="product-detail__purchase">
          <div className="product-detail__quantity">
            <span>Quantity</span>
            <div className="product-detail__quantity-controls">
              <button type="button" onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}>
                −
              </button>
              <input
                type="number"
                min="1"
                max="99"
                value={quantity}
                onChange={(event) => {
                  const next = Number(event.target.value)
                  if (Number.isFinite(next)) {
                    setQuantity(Math.max(1, Math.min(99, next)))
                  }
                }}
              />
              <button type="button" onClick={() => setQuantity((prev) => Math.min(99, prev + 1))}>
                +
              </button>
            </div>
          </div>
          <button type="button" className="product-detail__cta" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>

        <div className="product-detail__meta">
          <span>Category: {product.category ?? 'General'}</span>
          <span>SKU: {product.sku ?? product._id ?? product.id}</span>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

