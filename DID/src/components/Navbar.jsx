import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="top-nav">
      <div className="container nav-inner">
        <h1 className="brand">
          <NavLink to="/" className="brand-link">
            Decentralized Student Identity
          </NavLink>
        </h1>
        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink
            to="/student"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Student
          </NavLink>
          <NavLink
            to="/issuer"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            College Issuer
          </NavLink>
          <NavLink to="/verify" className={({ isActive }) => (isActive ? 'active' : '')}>
            Verifier
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
