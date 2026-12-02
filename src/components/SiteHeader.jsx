import { Link } from 'react-router-dom'

export default function SiteHeader({
  isAuthenticated,
  isLoggingOut,
  isMenuOpen,
  onLogout,
  onToggleMenu,
  onCloseMenu,
}) {
  return (
    <>
      <div className="announcement-bar">
        <p>Envío gratis en pedidos de más de <strong>60 €</strong> <span aria-hidden="true">·</span> Edición limitada disponible</p>
      </div>

      <header className="site-header">
        <div className="header-primary">
          <div className="header-primary__inner">
            <button
              className="header-menu-toggle"
              type="button"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              aria-controls="category-navigation"
              onClick={onToggleMenu}
            >
              <span /><span /><span />
            </button>

            <nav className="header-quick-links" aria-label="Enlaces principales">
              <Link to="/#best-sellers">Tienda</Link>
              <Link to="/#home-hero-title">Trunks</Link>
              <Link to="/#site-footer">Nosotros</Link>
            </nav>

            <Link className="brand" to="/" aria-label="Capsule Future Store, inicio">
              <span className="brand-mark" aria-hidden="true"><i /></span>
              <span className="brand-name">CAPSULE <b>FUTURE</b> STORE</span>
            </Link>

            <div className="header-actions" aria-label="Acciones de tienda">
              <button className="header-icon-button search-action" type="button" aria-label="Buscar productos" title="Búsqueda disponible próximamente" disabled>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6" /><path d="m16 16 4.2 4.2" /></svg>
              </button>
              <Link className="header-account" to={isAuthenticated ? '/' : '/login'} aria-label="Cuenta">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4" /><path d="M5.2 20c.6-3.4 3.1-5.4 6.8-5.4s6.2 2 6.8 5.4" /></svg>
                <span>Cuenta</span>
              </Link>
              <button className="header-cart" type="button" aria-label="Carrito, 0 artículos" title="Carrito disponible próximamente" disabled>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 4.5h2l2.2 10.1a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.5l1.4-6.4H6.4" /><circle cx="10" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></svg>
                <span className="cart-count">0</span>
              </button>
              {isAuthenticated && (
                <button className="header-logout" type="button" onClick={onLogout} disabled={isLoggingOut}>
                  {isLoggingOut ? 'Cerrando…' : 'Cerrar sesión'}
                </button>
              )}
            </div>
          </div>
        </div>

        <nav className={`category-nav${isMenuOpen ? ' is-open' : ''}`} id="category-navigation" aria-label="Categorías">
          <Link to="/#categories" onClick={onCloseMenu}>ROPA</Link>
          <Link to="/#categories" onClick={onCloseMenu}>FIGURAS</Link>
          <Link to="/#categories" onClick={onCloseMenu}>RÉPLICAS</Link>
          <Link to="/#categories" onClick={onCloseMenu}>ACCESORIOS</Link>
          <Link to="/#categories" onClick={onCloseMenu}>PÓSTERS</Link>
          <Link to="/#categories" onClick={onCloseMenu}>PACKS</Link>
          <Link className="category-nav__offers" to="/#best-sellers" onClick={onCloseMenu}>OFERTAS</Link>
          <Link className="mobile-account" to={isAuthenticated ? '/' : '/login'} onClick={onCloseMenu}>CUENTA</Link>
          {!isAuthenticated && <Link className="mobile-account" to="/register" onClick={onCloseMenu}>CREAR CUENTA</Link>}
          {isAuthenticated && (
            <button className="mobile-logout" type="button" onClick={onLogout} disabled={isLoggingOut}>
              {isLoggingOut ? 'Cerrando sesión…' : 'CERRAR SESIÓN'}
            </button>
          )}
        </nav>
      </header>
    </>
  )
}
