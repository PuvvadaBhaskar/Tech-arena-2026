import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Decentralized Student Identity</h1>
          <p className="hero-subtitle">
            Secure, verifiable digital credentials for education
          </p>
          <p className="hero-description">
            Create, issue, and verify student credentials on the blockchain. 
            Full control, complete transparency, instant verification.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn btn-primary">
              Sign In
            </Link>
            <Link to="/signup" className="btn btn-secondary">
              Create Account
            </Link>
          </div>
          <div className="hero-buttons" style={{ marginTop: '1rem', gap: '0.8rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Or continue as:</span>
          </div>
          <div className="hero-buttons">
            <Link to="/role-select" className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>
              Select Role
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>How It Works</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Student Dashboard</h3>
              <p>
                Create your decentralized identity, receive credentials from 
                colleges, and share them securely with verifiers.
              </p>
              <Link to="/student" className="feature-link">
                Go to Student Dashboard →
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🏫</div>
              <h3>Issuer Dashboard</h3>
              <p>
                Issue verifiable credentials to students. Create tamper-proof 
                certificates on the blockchain instantly.
              </p>
              <Link to="/issuer" className="feature-link">
                Go to Issuer Dashboard →
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Verifier Page</h3>
              <p>
                Verify student credentials instantly. Get instant confirmation 
                of credential authenticity and validity.
              </p>
              <Link to="/verify" className="feature-link">
                Go to Verifier Page →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="benefits">
        <div className="container">
          <h2>Key Benefits</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <h4>Decentralized</h4>
              <p>No single point of failure. Your identity is yours alone.</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <h4>Secure</h4>
              <p>Blockchain-backed credentials are immutable and tamper-proof.</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <h4>Instant Verification</h4>
              <p>Verify credentials in seconds without contacting institutions.</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <h4>Student Control</h4>
              <p>Share only what you want. Full privacy and control over data.</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <h4>Always Available</h4>
              <p>Access your credentials anywhere, anytime, forever.</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <h4>No Forgeries</h4>
              <p>Blockchain verification makes credential fraud impossible.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join the future of educational credentials.</p>
          <div className="cta-buttons">
            <Link to="/student" className="btn btn-primary">
              As a Student
            </Link>
            <Link to="/issuer" className="btn btn-primary">
              As an Issuer
            </Link>
            <Link to="/verify" className="btn btn-primary">
              As a Verifier
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <p>&copy; 2026 Decentralized Student Identity. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
