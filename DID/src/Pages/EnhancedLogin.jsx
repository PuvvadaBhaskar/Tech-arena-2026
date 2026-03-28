import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/api'
import Alert from '../components/Alert'
import './Login.css'

function EnhancedLogin() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [alert, setAlert] = useState(null)
  const [showPassword, setShowPassword] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      setAlert({ type: 'error', message: 'Please fix the errors below' })
      return
    }

    setLoading(true)
    setAlert(null)

    try {
      // Try to login via backend API
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      })

      const { token, user } = response.data

      // Store auth data
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_email', formData.email)
      localStorage.setItem('user_name', user.name || 'User')
      localStorage.setItem('user_id', user.id)

      if (formData.rememberMe) {
        localStorage.setItem('remember_email', formData.email)
      } else {
        localStorage.removeItem('remember_email')
      }

      setAlert({ type: 'success', message: 'Login successful! Redirecting...' })

      setTimeout(() => {
        navigate('/role-select')
      }, 1200)
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'Login failed. Please try again.'
      setAlert({ type: 'error', message: errorMsg })
    } finally {
      setLoading(false)
    }
  }

  // Auto-fill remembered email
  const handleFocusEmail = () => {
    if (!formData.email) {
      const remembered = localStorage.getItem('remember_email')
      if (remembered) {
        setFormData((prev) => ({ ...prev, email: remembered, rememberMe: true }))
      }
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-header">
          <h1 id="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign in to continue to your dashboard.</p>
        </div>

        {alert && <Alert type={alert.type} message={alert.message} />}

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={handleFocusEmail}
              className={errors.email ? 'input-error' : ''}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span id="email-error" className="error-text">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <div className="password-header">
              <label htmlFor="password">Password</label>
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'input-error' : ''}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            {errors.password && (
              <span id="password-error" className="error-text">
                {errors.password}
              </span>
            )}
          </div>

          <div className="remember-forgot">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="forgot-link">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="primary-btn login-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span> Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="login-divider">or</div>

        <div className="social-login">
          <button type="button" className="social-btn google-btn" disabled={loading}>
            🔵 Sign in with Google
          </button>
          <button type="button" className="social-btn github-btn" disabled={loading}>
            ⚫ Sign in with GitHub
          </button>
        </div>

        <p className="login-footer">
          Don't have an account?{' '}
          <Link to="/signup" className="link-highlight">
            Create one here
          </Link>
        </p>

        <p className="login-footer">
          <Link to="/" className="link-subtle">
            Back to home
          </Link>
        </p>
      </section>
    </main>
  )
}

export default EnhancedLogin
