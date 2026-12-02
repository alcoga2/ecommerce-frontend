import { Link } from 'react-router-dom'
import './Home.css'

const categories = [
  { name: 'Ropa', detail: 'Viste tu saga', code: '01' },
  { name: 'Figuras', detail: 'Tus guerreros', code: '02' },
  { name: 'Réplicas', detail: 'Piezas legendarias', code: '03' },
  { name: 'Accesorios', detail: 'Detalles de otro mundo', code: '04' },
  { name: 'Pósters y arte', detail: 'Tu pared, tu universo', code: '05' },
  { name: 'Packs', detail: 'Colecciones especiales', code: '06' },
]

const products = [
  {
    name: 'Son Goku Super Saiyan',
    category: 'Figuras · Guerreros Z',
    description: 'Una transformación legendaria en formato de colección.',
    price: '29,99 €',
    badge: 'DESTACADO',
    tone: 'gold',
  },
  {
    name: 'Vegeta',
    category: 'Figuras · Orgullo Saiyan',
    description: 'El príncipe Saiyan, listo para defender su lugar.',
    price: '24,99 €',
    badge: 'COLECCIÓN',
    tone: 'violet',
  },
  {
    name: 'Shenron',
    category: 'Réplicas · Esferas del Dragón',
    description: 'El guardián eterno para completar tu universo.',
    price: '39,99 €',
    badge: 'EDICIÓN ESPECIAL',
    tone: 'sky',
  },
]

const reviews = [
  { quote: 'Aquí aparecerá la opinión de un cliente.', by: 'Reseña de prueba' },
  { quote: 'Espacio reservado para una experiencia de compra.', by: 'Reseña de prueba' },
  { quote: 'Añade aquí una opinión real de la comunidad.', by: 'Reseña de prueba' },
]

export default function Home() {
  return (
    <main className="home-page">
      <div className="home-container">
        <section className="home-hero" aria-labelledby="home-hero-title">
          <div className="home-hero__copy">
            <span className="home-kicker"><span className="capsule-symbol" aria-hidden="true" /> CAPSULE FUTURE STORE</span>
            <p className="home-hero__overline">La línea temporal te necesita</p>
            <h1 id="home-hero-title">Forja tu propio <span>futuro.</span></h1>
            <p className="home-hero__intro">Equípate como un guerrero del futuro. Encuentra figuras, réplicas y piezas para llevar tu universo favorito a casa.</p>
            <div className="home-hero__actions">
              <a className="home-button home-button--gold" href="#best-sellers">Explorar la tienda <span aria-hidden="true">↗</span></a>
              <Link className="home-button home-button--outline" to="/register">Únete a la misión</Link>
            </div>
            <div className="home-hero__note"><span aria-hidden="true">✦</span> La aventura continúa en tu colección</div>
          </div>

        </section>

        <section className="home-categories" id="categories" aria-labelledby="categories-title">
          <div className="home-section-heading">
            <div>
              <p className="home-section-kicker">Encuentra tu universo</p>
              <h2 id="categories-title">Explora por categoría</h2>
            </div>
            <span className="home-section-index">01 <i /> 06</span>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-tile" key={category.name}>
                <span className="category-tile__code">{category.code}</span>
                <span className="category-capsule" aria-hidden="true"><i /></span>
                <strong>{category.name}</strong>
                <small>{category.detail}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="home-products" id="best-sellers" aria-labelledby="products-title">
          <div className="home-section-heading">
            <div>
              <p className="home-section-kicker">Piezas seleccionadas</p>
              <h2 id="products-title">El arsenal de la semana</h2>
            </div>
            <a className="home-text-link" href="#categories">Ver categorías <span aria-hidden="true">→</span></a>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="home-product-card" key={product.name}>
                <div className={`product-placeholder product-placeholder--${product.tone}`} role="img" aria-label={`Espacio de imagen de prueba para ${product.name}`}>
                  <span className="product-badge">{product.badge}</span>
                  <span className="product-placeholder__code">CAPSULE / 0{index + 1}</span>
                  <span className="product-placeholder__orb" aria-hidden="true">{index + 1}</span>
                  <span className="product-placeholder__hint">Imagen de producto</span>
                </div>
                <div className="home-product-card__body">
                  <p className="home-product-card__category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="home-product-card__description">{product.description}</p>
                  <div className="home-product-card__footer">
                    <strong>{product.price}</strong>
                    <span aria-hidden="true">✦</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="timeline-promo" aria-labelledby="timeline-title">
          <div className="timeline-promo__art" aria-hidden="true">
            <span className="promo-capsule"><i /></span>
            <span className="promo-orbit promo-orbit--one" />
            <span className="promo-orbit promo-orbit--two" />
          </div>
          <div className="timeline-promo__copy">
            <p className="home-section-kicker">Pack especial · Capsule Future</p>
            <h2 id="timeline-title">Pack Línea Temporal</h2>
            <p>Un conjunto pensado para quienes protegen el futuro y coleccionan cada momento de la saga.</p>
            <a className="home-button home-button--gold" href="#best-sellers">Descubrir la colección <span aria-hidden="true">↗</span></a>
          </div>
          <span className="timeline-promo__stamp">FUTURE<br />IS YOURS</span>
        </section>

        <section className="home-reviews" aria-labelledby="reviews-title">
          <div className="home-section-heading">
            <div>
              <p className="home-section-kicker">Voces de la comunidad</p>
              <h2 id="reviews-title">Una saga que nos une</h2>
            </div>
            <span className="review-stars">RESEÑAS DE PRUEBA</span>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <blockquote className="review-card" key={review.by}>
                <span className="review-card__mark" aria-hidden="true">“</span>
                <p>{review.quote}</p>
                <cite>{review.by}</cite>
              </blockquote>
            ))}
          </div>
          <p className="reviews-note">Mensajes de ejemplo · Sustituir por opiniones reales de clientes</p>
        </section>

        <section className="home-newsletter" aria-labelledby="newsletter-title">
          <div className="newsletter-capsule" aria-hidden="true"><i /></div>
          <div>
            <p className="home-section-kicker">Señal desde el futuro</p>
            <h2 id="newsletter-title">Recibe noticias de la Capsule.</h2>
            <p>Próximamente: novedades, lanzamientos y nuevas misiones de colección.</p>
          </div>
          <Link to="/register" className="home-button home-button--outline">Crear mi cuenta <span aria-hidden="true">→</span></Link>
        </section>
      </div>

    </main>
  )
}
