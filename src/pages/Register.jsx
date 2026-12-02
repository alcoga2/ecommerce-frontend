import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Register() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const userData = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      password: formData.get('password'),
    }

    setIsSubmitting(true)
    setFeedback(null)

    try {
      const response = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok) {
        if (result?.error?.code === 'DUPLICATE_KEY_ERROR') {
          throw new Error('Ese correo ya está registrado. Prueba a iniciar sesión.')
        }

        const details = result?.error?.details
          ?.map(({ field, message }) => `${field}: ${message}`)
          .join(' ')
        throw new Error(details || result?.error?.message || 'No se pudo crear la cuenta.')
      }

      form.reset()
      setFeedback({ type: 'success', message: 'Cuenta creada correctamente.' })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof TypeError
          ? 'No se pudo conectar con la API. Comprueba que el backend está activo en el puerto 3000.'
          : error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page container py-5">
      <section className="auth-card" aria-labelledby="register-title">
        <div className="auth-heading">
          <span className="auth-kicker">Únete a la colección</span>
          <h1 id="register-title">Crea tu cuenta</h1>
          <p>Guarda tus figuras favoritas y encuentra tu próxima pieza.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label" htmlFor="register-name">Nombre</label>
            <input
              className="form-control"
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre"
              minLength={2}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="register-email">Correo electrónico</label>
            <input
              className="form-control"
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nombre@ejemplo.com"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="register-password">Contraseña</label>
            <input
              className="form-control"
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 12 caracteres"
              minLength={12}
              required
            />
            <span className="field-hint">Usa al menos 12 caracteres.</span>
          </div>

          <button className="btn btn-warning auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        {feedback && (
          <div className={`auth-feedback ${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'} aria-live="polite">
            {feedback.message}{' '}
            {feedback.type === 'success' && <Link to="/login">Inicia sesión</Link>}
          </div>
        )}

        <p className="auth-switch">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
        <Link className="auth-back-link" to="/">← Volver a la tienda</Link>
      </section>
    </main>
  )
}
