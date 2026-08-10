import { useState, type FormEvent } from 'react'
import { supabase, resolveEmail } from '../lib/supabase'

export default function Login() {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: resolveEmail(user),
      password: pass
    })
    setLoading(false)
    if (error) {
      setError('Usuario o contraseña incorrectos. Probá de nuevo.')
    }
  }

  return (
    <div className="login">
      <div className="login-card">
        <div className="login-logo">
          <svg viewBox="0 0 64 64" className="login-mug" aria-hidden="true">
            <path
              d="M14 18h30a2 2 0 0 1 2 2v4h4a8 8 0 0 1 0 16h-4.6A16 16 0 0 1 30 52h-2A16 16 0 0 1 12 36V20a2 2 0 0 1 2-2Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M46 28h4a4 4 0 0 1 0 8h-4" fill="none" stroke="currentColor" strokeWidth="3" />
            <path
              d="M22 12c0-2 2-2 2-4M30 12c0-2 2-2 2-4M38 12c0-2 2-2 2-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </div>
        <h1 className="login-title">Starmugs</h1>
        <p className="login-sub">Tu álbum de tazas Starbucks del mundo</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label className="field">
            <span>Usuario o email</span>
            <input
              type="text"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              placeholder="Vero"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="username"
              required
            />
          </label>
          <label className="field">
            <span>Contraseña</span>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••••"
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>

        <p className="login-foot">Coleccioná el mundo, una taza a la vez ✦</p>
      </div>
    </div>
  )
}
