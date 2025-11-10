import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

function Home({ onCartToggle }) {
  const { products, loading, error } = useProducts()

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">New arrivals</p>
          <h1>Discover products curated for everyday excellence</h1>
          <p className="hero__subtitle">
            Sleek design, thoughtful materials, and effortless shopping. Browse our collection of tech, fashion, and
            lifestyle essentials sourced from trusted partners.
          </p>
          <div className="hero__actions">
            <a className="hero__cta" href="#catalog">
              Shop now
            </a>
            <a className="hero__link" href="#collections">
              View collections →
            </a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__gradient" />
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80"
            alt="Curated gadgets"
          />
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="catalog__header">
          <h2>Featured products</h2>
          <p>Handpicked items from our partners. Updated daily.</p>
        </div>
        {loading && <p className="catalog__status">Loading products...</p>}
        {error && (
          <p className="catalog__status catalog__status--error">
            We couldn't load products right now. Please try again shortly.
          </p>
        )}
        {!loading && !error && (
          <div className="catalog__grid">
            {products.map((product) => (
              <ProductCard key={product._id ?? product.id} product={product} onQuickAdd={onCartToggle} />
            ))}
          </div>
        )}
      </section>

      <section className="collections" id="collections">
        <h2>Shop by collection</h2>
        <div className="collections__grid">
          {['Lifestyle', 'Workspace', 'Wearables', 'Accessories'].map((collection) => (
            <article key={collection} className="collections__item">
              <h3>{collection}</h3>
              <p>Curated products designed to elevate your {collection.toLowerCase()}.</p>
              <button type="button">Explore</button>
            </article>
          ))}
        </div>
      </section>

      <section className="support" id="support">
        <div className="support__card">
          <h2>Need help choosing?</h2>
          <p>Our team can guide you through specs, sizing, and custom bundles to match your workflow.</p>
          <a href="mailto:support@shopsphere.com" className="support__link">
            Email support
          </a>
        </div>
        <div className="support__card">
          <h2>Fast shipping</h2>
          <p>Worldwide delivery in 3-5 business days with tracked orders and hassle-free returns.</p>
          <a href="#shipping" className="support__link">
            Shipping details
          </a>
        </div>
      </section>
    </div>
  )
}

export default Home

