import { useMemo } from 'react'
import { useCart } from '../context/CartContext'

function CartDrawer({ isOpen, onClose }) {
  const { items, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } = useCart()

  const isEmpty = useMemo(() => items.length === 0, [items])

  return (
    <>
      <div
        className={`cart-backdrop${isOpen ? ' cart-backdrop--visible' : ''}`}
        role="presentation"
        onClick={onClose}
      />
      <aside className={`cart-drawer${isOpen ? ' cart-drawer--open' : ''}`} aria-hidden={!isOpen}>
        <div className="cart-drawer__header">
          <h2>
            Cart
            <span className="cart-drawer__badge">{cartCount}</span>
          </h2>
          <button type="button" onClick={onClose} className="cart-drawer__close" aria-label="Close cart">
            ×
          </button>
        </div>
        <div className="cart-drawer__body">
          {isEmpty ? (
            <div className="cart-drawer__empty">
              <p>Your cart is empty. Start exploring our collection!</p>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {items.map((item) => (
                <li key={item.id} className="cart-drawer__item">
                  <div className="cart-drawer__item-media">
                    {item.image ? <img src={item.image} alt={item.name} /> : <div className="cart-drawer__placeholder" />}
                  </div>
                  <div className="cart-drawer__item-content">
                    <h3>{item.name}</h3>
                    <span className="cart-drawer__item-price">
                      ${Number(item.price).toFixed(2)} × {item.quantity}
                    </span>
                    <div className="cart-drawer__quantity">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-drawer__remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="cart-drawer__footer">
          <div className="cart-drawer__summary">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>
          <div className="cart-drawer__actions">
            <button type="button" className="cart-drawer__clear" onClick={clearCart} disabled={isEmpty}>
              Clear Cart
            </button>
            <button type="button" className="cart-drawer__checkout" disabled={isEmpty}>
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default CartDrawer

