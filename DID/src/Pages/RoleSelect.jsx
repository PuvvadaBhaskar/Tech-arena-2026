import { useNavigate } from 'react-router-dom'

function RoleSelect() {
  const navigate = useNavigate()

  const roles = [
    {
      id: 'student',
      title: 'Student',
      description: 'View and manage your digital credentials',
      icon: '📚',
      route: '/student',
    },
    {
      id: 'issuer',
      title: 'College / Issuer',
      description: 'Issue credentials to students',
      icon: '🏫',
      route: '/issuer',
    },
    {
      id: 'verifier',
      title: 'Verifier',
      description: 'Verify student credentials',
      icon: '✓',
      route: '/verify',
    },
  ]

  const handleSelectRole = (route) => {
    navigate(route)
  }

  return (
    <div className="container">
      <div className="single-panel-page">
        <div className="role-select-page">
          <div className="role-select-header">
            <h1>Select Your Role</h1>
            <p>Choose how you'd like to use DID Student Wallet</p>
          </div>

          <div className="role-grid">
            {roles.map((role) => (
              <div key={role.id} className="role-card">
                <div className="role-icon">{role.icon}</div>
                <h2>{role.title}</h2>
                <p>{role.description}</p>
                <button
                  className="role-btn primary-btn"
                  onClick={() => handleSelectRole(role.route)}
                >
                  Continue as {role.title}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleSelect
