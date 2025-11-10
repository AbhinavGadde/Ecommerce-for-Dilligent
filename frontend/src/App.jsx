import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import { CartProvider } from './context/CartContext'

function App() {
  const [isCartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <div className="app">
        <Header onCartToggle={() => setCartOpen((prev) => !prev)} />
        <main className="app__content">
          <Routes>
            <Route path="/" element={<Home onCartToggle={() => setCartOpen(true)} />} />
            <Route path="/products/:id" element={<ProductDetail onCartToggle={() => setCartOpen(true)} />} />
          </Routes>
        </main>
        <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  )
}

export default App
