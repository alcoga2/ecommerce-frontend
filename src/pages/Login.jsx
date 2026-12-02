import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const credentials = {
      email: formData.get('email').trim(),
      password: formData.get('password'),
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok) {
        if (result?.error?.code === 'INVALID_CREDENTIALS') {
          throw new Error('El correo o la contraseña no son correctos.')
        }
        throw new Error(result?.error?.message || 'No se pudo iniciar sesión.')
      }

      const { accessToken, refreshToken } = result?.data || {}
      if (!accessToken || !refreshToken) {
        throw new Error('La API no devolvió los tokens de sesión esperados.')
      }

      sessionStorage.setItem('accessToken', accessToken)
      sessionStorage.setItem('refreshToken', refreshToken)
      sessionStorage.setItem('user', JSON.stringify(result.data.user))
      window.dispatchEvent(new Event('ecommerce-auth-change'))
      navigate('/', { replace: true })
    } catch (error) {
      setErrorMessage(
        error instanceof TypeError
          ? 'No se pudo conectar con la API. Comprueba que el backend está activo en el puerto 3000.'
          : error.message
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page container py-5">
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-heading">
          <span className="auth-kicker">Dragon Ball Figures</span>
          <h1 id="login-title">¡Qué bueno verte de nuevo!</h1>
          <p>Inicia sesión para seguir explorando tu colección.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label" htmlFor="login-email">Correo electrónico</label>
            <input
              className="form-control"
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nombre@ejemplo.com"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="login-password">Contraseña</label>
            <input
              className="form-control"
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Escribe tu contraseña"
              required
            />
          </div>

          <button className="btn btn-warning auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Iniciando sesión…' : 'Iniciar sesión'}
          </button>
        </form>

        {errorMessage && <div className="auth-feedback error" role="alert" aria-live="polite">{errorMessage}</div>}

        <p className="auth-switch">
          ¿Aún no tienes cuenta? <Link to="/register">Crear una cuenta</Link>
        </p>
        <Link className="auth-back-link" to="/">← Volver a la tienda</Link>
      </section>
    </main>
  )
}
