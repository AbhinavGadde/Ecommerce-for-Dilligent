import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Header({ onCartToggle }) {
  const { cartCount } = useCart()

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <NavLink to="/" className="app-header__brand">
          ShopSphere
        </NavLink>
        <nav className="app-header__nav">
          <NavLink to="/" className="app-header__link">
            Home
          </NavLink>
          <a href="#collections" className="app-header__link">
            Collections
          </a>
          <a href="#support" className="app-header__link">
            Support
          </a>
        </nav>
        <button type="button" className="app-header__cart" onClick={onCartToggle}>
          <span className="app-header__cart-label">Cart</span>
          <span className="app-header__cart-count" aria-label={`${cartCount} items in cart`}>
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header

