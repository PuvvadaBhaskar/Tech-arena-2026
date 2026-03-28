import { useState } from 'react'

function CredentialCard({ credential, onView, onShare }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const statusClass = credential.status === 'Verified' ? 'verified' : 'revoked'
  const statusIcon = credential.status === 'Verified' ? '✓' : '✕'

  return (
    <div className={`credential-card ${statusClass}`}>
      <div className="card-header">
        <div>
          <h3 className="card-title">{credential.title}</h3>
          <p className="card-issuer">Issued by: {credential.issuer}</p>
        </div>
        <div className={`status-badge ${statusClass}`}>
          <span className="status-icon">{statusIcon}</span>
          {credential.status}
        </div>
      </div>

      <div className="card-body">
        <p className="card-date">
          <strong>Date Issued:</strong> {credential.date}
        </p>
        {credential.degree && (
          <p className="card-degree">
            <strong>Degree:</strong> {credential.degree}
          </p>
        )}
      </div>

      <div className="card-actions">
        <button
          onClick={() => {
            setIsExpanded(!isExpanded)
            if (onView) onView(credential)
          }}
          className="card-btn view-btn"
        >
          {isExpanded ? 'Hide Details' : 'View Details'}
        </button>
        <button onClick={() => onShare(credential)} className="card-btn share-btn">
          Share
        </button>
      </div>

      {isExpanded && (
        <div className="card-details">
          <hr />
          <p>
            <strong>Credential ID:</strong> {credential.id}
          </p>
          <p>
            <strong>Full Title:</strong> {credential.title}
          </p>
          <p>
            <strong>Authority:</strong> {credential.issuer}
          </p>
          <p className="detail-info">
            This credential is verified on the blockchain and can be shared securely.
          </p>
        </div>
      )}
    </div>
  )
}

export default CredentialCard
