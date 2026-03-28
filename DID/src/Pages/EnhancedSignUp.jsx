import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../services/api'
import Alert from '../components/Alert'
import './Login.css'

function EnhancedSignUp() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [alert, setAlert] = useState(null)
  const [showPasswords, setShowPasswords] = useState({
    password: false,
    confirmPassword: false,
  })
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    label: '',
    color: '',
  })

  const calculatePasswordStrength = (password) => {
    let score = 0
    const checks = [
      password.length >= 8,
      /[a-z]/.test(password),
      /[A-Z]/.test(password),
      /\d/.test(password),
      /[^a-zA-Z0-9]/.test(password),
    ]

    checks.forEach((check) => {
      if (check) score++
    })

    const strengthLevels = [
      { label: 'Very Weak', color: '#dc2626' },
      { label: 'Weak', color: '#f97316' },
      { label: 'Fair', color: '#eab308' },
      { label: 'Good', color: '#84cc16' },
      { label: 'Strong', color: '#22c55e' },
    ]

    const strength = strengthLevels[score] || strengthLevels[0]
    setPasswordStrength({ score, ...strength })
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters'
    }

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    } else if (passwordStrength.score < 3) {
      newErrors.password = 'Password is too weak. Use uppercase, numbers, and symbols.'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }))

    if (name === 'password' && newValue) {
      calculatePasswordStrength(newValue)
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      setAlert({ type: 'error', message: 'Please fix the errors below' })
      return
    }

    setLoading(true)
    setAlert(null)

    try {
      // Try to register via backend API
      const response = await registerUser({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
      })

      const { user, verificationSent } = response.data

      // Store user data
      localStorage.setItem('user_email', formData.email)
      localStorage.setItem('user_name', formData.fullName)
      localStorage.setItem('user_id', user.id)
      localStorage.setItem('email_verified', 'false')

      if (verificationSent) {
        setAlert({
          type: 'success',
          message: 'Account created! Check your email to verify. Redirecting...',
        })
        setTimeout(() => {
          navigate('/verify-email', { state: { email: formData.email } })
        }, 2000)
      } else {
        setAlert({
          type: 'success',
          message: 'Account created! Redirecting to role selection...',
        })
        setTimeout(() => {
          navigate('/role-select')
        }, 1500)
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        'Sign up failed. Please try again.'
      setAlert({ type: 'error', message: errorMsg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="signup-title">
        <div className="login-header">
          <h1 id="signup-title">Create Account</h1>
          <p className="login-subtitle">
            Join DID Student Wallet to manage your credentials
          </p>
        </div>

        {alert && <Alert type={alert.type} message={alert.message} />}

        <form className="login-form" onSubmit={handleSignUp}>
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              className={errors.fullName ? 'input-error' : ''}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            />
            {errors.fullName && (
              <span id="fullName-error" className="error-text">
                {errors.fullName}
              </span>
            )}
          </div>

          {/* Email */}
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
              className={errors.email ? 'input-error' : ''}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span id="email-error" className="error-text">
                {errors.email}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <div className="password-header">
              <label htmlFor="password">Password</label>
              <button
                type="button"
                className="toggle-password"
                onClick={() =>
                  setShowPasswords((prev) => ({
                    ...prev,
                    password: !prev.password,
                  }))
                }
                aria-label={showPasswords.password ? 'Hide password' : 'Show password'}
              >
                {showPasswords.password ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            <input
              id="password"
              type={showPasswords.password ? 'text' : 'password'}
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'input-error' : ''}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />

            {formData.password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div
                    className="strength-fill"
                    style={{
                      width: `${(passwordStrength.score / 5) * 100}%`,
                      backgroundColor: passwordStrength.color,
                    }}
                  ></div>
                </div>
                <span
                  className="strength-label"
                  style={{ color: passwordStrength.color }}
                >
                  Password strength: {passwordStrength.label}
                </span>
              </div>
            )}

            {errors.password && (
              <span id="password-error" className="error-text">
                {errors.password}
              </span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <div className="password-header">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <button
                type="button"
                className="toggle-password"
                onClick={() =>
                  setShowPasswords((prev) => ({
                    ...prev,
                    confirmPassword: !prev.confirmPassword,
                  }))
                }
                aria-label={
                  showPasswords.confirmPassword ? 'Hide password' : 'Show password'
                }
              >
                {showPasswords.confirmPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            <input
              id="confirmPassword"
              type={showPasswords.confirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={errors.confirmPassword ? 'input-error' : ''}
              aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
            />
            {errors.confirmPassword && (
              <span id="confirmPassword-error" className="error-text">
                {errors.confirmPassword}
              </span>
            )}
          </div>

          {/* Terms Checkbox */}
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <span>
                I agree to the{' '}
                <a href="#terms" className="link-inline">
                  Terms & Conditions
                </a>
              </span>
            </label>
            {errors.agreeTerms && (
              <span className="error-text">{errors.agreeTerms}</span>
            )}
          </div>

          <button
            type="submit"
            className="primary-btn login-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="login-footer">
          Already have an account?{' '}
          <Link to="/login" className="link-highlight">
            Sign in here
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

export default EnhancedSignUp
