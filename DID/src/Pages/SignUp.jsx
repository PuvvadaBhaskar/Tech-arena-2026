import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Alert from '../components/Alert'

function SignUp() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSignUp = async (e) => {
    e.preventDefault()

    if (!formData.fullName || !formData.email || !formData.password) {
      setAlert({ type: 'error', message: 'Please fill in all fields' })
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setAlert({ type: 'error', message: 'Passwords do not match' })
      return
    }

    if (formData.password.length < 6) {
      setAlert({ type: 'error', message: 'Password must be at least 6 characters' })
      return
    }

    setLoading(true)
    setAlert(null)

    try {
      // For demo: store user data in localStorage
      const userData = {

        fullName: formData.fullName,
        email: formData.email,
        createdAt: new Date().toISOString(),
      }

      localStorage.setItem('user_email', formData.email)
      localStorage.setItem('user_name', formData.fullName)
      localStorage.setItem('user_logged_in', 'true')

      setAlert({ type: 'success', message: 'Account created! Redirecting...' })

      setTimeout(() => {
        navigate('/role-select')
      }, 1200)
    } catch (err) {
        
      setAlert({ type: 'error', message: 'Sign up failed. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="single-panel-page">
        <main className="login-page">
          <section className="login-card">
            <h1>Create Account</h1>
            <p className="login-subtitle">
              Join DID Student Wallet to manage your credentials
            </p>

            {alert && <Alert type={alert.type} message={alert.message} />}

            <form className="login-form" onSubmit={handleSignUp}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="login-footer">
              Already have an account?{' '}
              <Link to="/login">Sign in here</Link>
            </p>

            <p className="login-footer">
              <Link to="/">Back to home</Link>
            </p>
          </section>
        </main>
      </div>
    </div>
  )
}

export default SignUp
