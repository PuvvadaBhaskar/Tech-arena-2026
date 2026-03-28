import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Alert from '../components/Alert'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState(null)

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      setAlert({ type: 'error', message: 'Please fill in all fields' })
      return
    }

    setLoading(true)
    setAlert(null)

    try {
      // For demo: store user data in localStorage
      localStorage.setItem('user_email', email)
      localStorage.setItem('user_logged_in', 'true')

      setAlert({ type: 'success', message: 'Login successful! Redirecting...' })

      setTimeout(() => {
        navigate('/role-select')
      }, 1200)
    } catch (err) {
      setAlert({ type: 'error', message: 'Login failed. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <h1 id="login-title">Welcome Back</h1>
        <p className="login-subtitle">Sign in to continue to your dashboard.</p>

        {alert && <Alert type={alert.type} message={alert.message} />}

        <form className="login-form" onSubmit={handleLogin}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Log In'}
          </button>
        </form>

        <p className="login-footer">
          New here? <Link to="/signup">Create an account</Link>
        </p>
        <p className="login-footer">
          <Link to="/">Back to home</Link>
        </p>
      </section>
    </main>
  )
}

export default Login
