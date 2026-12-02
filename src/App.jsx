import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import './App.css'

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(sessionStorage.getItem('accessToken')))
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutMessage, setLogoutMessage] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const showStoreChrome = !['/login', '/register'].includes(location.pathname)

  useEffect(() => {
    const syncAuthentication = () => {
      setIsAuthenticated(Boolean(sessionStorage.getItem('accessToken')))
    }

    window.addEventListener('ecommerce-auth-change', syncAuthentication)
    return () => window.removeEventListener('ecommerce-auth-change', syncAuthentication)
  }, [])

  async function handleLogout() {
    const refreshToken = sessionStorage.getItem('refreshToken')
    setIsLoggingOut(true)
    setLogoutMessage('')

    try {
      if (refreshToken) {
        const response = await fetch('/api/users/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        })

        if (!response.ok) {
          const result = await response.json().catch(() => null)
          throw new Error(result?.error?.message || 'No se pudo invalidar la sesión en el servidor.')
        }
      }
    } catch (error) {
      setLogoutMessage(`Sesión cerrada en este navegador, pero no se pudo invalidar en el servidor: ${error.message}`)
    } finally {
      sessionStorage.removeItem('accessToken')
      sessionStorage.removeItem('refreshToken')
      sessionStorage.removeItem('user')
      setIsAuthenticated(false)
      setIsLoggingOut(false)
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="app-shell">
      {showStoreChrome && (
        <SiteHeader
          isAuthenticated={isAuthenticated}
          isLoggingOut={isLoggingOut}
          isMenuOpen={isMenuOpen}
          onLogout={handleLogout}
          onToggleMenu={() => setIsMenuOpen((open) => !open)}
          onCloseMenu={() => setIsMenuOpen(false)}
        />
      )}
      {logoutMessage && <div className="container"><div className="auth-feedback error" role="alert">{logoutMessage}</div></div>}
      <Outlet />
      {showStoreChrome && <SiteFooter />}
    </div>
  )
}
