import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand-block">
          <Link className="brand site-footer__brand" to="/">
            <span className="brand-mark" aria-hidden="true"><i /></span>
            <span className="brand-name">CAPSULE <b>FUTURE</b> STORE</span>
          </Link>
          <p>Forja tu propio futuro.<br />Una tienda para guerreros y coleccionistas.</p>
        </div>

        <div className="site-footer__column">
          <h2>Cuenta</h2>
          <Link to="/login">Iniciar sesión</Link>
          <Link to="/register">Crear cuenta</Link>
        </div>
        <div className="site-footer__column">
          <h2>Empresa</h2>
          <a href="/#home-hero-title">Nuestra misión</a>
          <a href="/#best-sellers">Colección</a>
        </div>
        <div className="site-footer__column">
          <h2>Ayuda</h2>
          <span>Envíos y devoluciones</span>
          <span>Preguntas frecuentes</span>
        </div>
        <div className="site-footer__column">
          <h2>Conecta</h2>
          <span>Instagram</span>
          <span>Comunidad</span>
        </div>

        <div className="site-footer__newsletter">
          <div>
            <h2>Noticias desde el futuro</h2>
            <p>Novedades y lanzamientos de la colección.</p>
          </div>
          <div className="newsletter-field">
            <input className="ui-input" type="email" placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" />
            <button className="newsletter-submit" type="button" aria-label="Suscripción próximamente" disabled>→</button>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© 2026 Capsule Future Store</p>
        <div className="site-footer__legal">
          <span>Privacidad</span><span>Términos</span><span>Cookies</span>
        </div>
        <span>España · EUR €</span>
      </div>
    </footer>
  )
}
