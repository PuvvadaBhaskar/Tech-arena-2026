import { useState, useEffect } from 'react'
import WalletNavbar from '../components/WalletNavbar'
import WalletSidebar from '../components/WalletSidebar'
import CredentialCard from '../components/CredentialCard'
import ShareModal from '../components/ShareModal'
import useCredentials from '../hooks/useCredentials'

function StudentWalletDashboard() {
  const [did, setDid] = useState(() => localStorage.getItem('studentDid') || '')
  const [activeTab, setActiveTab] = useState('dashboard')
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [selectedCredential, setSelectedCredential] = useState(null)
  const [notification, setNotification] = useState('')

  const { credentials, loading } = useCredentials(did)

  // Save DID to localStorage
  useEffect(() => {
    if (did) {
      localStorage.setItem('studentDid', did)
    }
  }, [did])

  const handleLogout = () => {
    localStorage.removeItem('studentDid')
    setDid('')
    setNotification('Logged out successfully')
    setTimeout(() => setNotification(''), 3000)
  }

  const handleViewCredential = (credential) => {
    setSelectedCredential(credential)
  }

  const handleShareCredential = (credential) => {
    setSelectedCredential(credential)
    setShareModalOpen(true)
  }

  const handleShareConfirm = (credential, shareLink) => {
    setNotification(`Credential shared! Link: ${shareLink.substring(0, 30)}...`)
    setTimeout(() => setNotification(''), 4000)
  }

  const verifiedCount = credentials.filter((c) => c.status === 'Verified').length

  return (
    <div className="wallet-layout">
      <WalletNavbar did={did} onLogout={handleLogout} />

      <div className="wallet-container">
        <WalletSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="wallet-main">
          {notification && <div className="notification">{notification}</div>}

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <section className="tab-content">
              <div className="dashboard-header">
                <h2>Welcome, Student</h2>
                <p>Manage your decentralized credentials</p>
              </div>

              {!did ? (
                <div className="no-did-message">
                  <p>No DID created yet. Go back to create one first.</p>
                </div>
              ) : (
                <>
                  <div className="summary-cards">
                    <div className="summary-card">
                      <div className="card-icon">📋</div>
                      <h3>{credentials.length}</h3>
                      <p>Total Credentials</p>
                    </div>
                    <div className="summary-card">
                      <div className="card-icon">✅</div>
                      <h3>{verifiedCount}</h3>
                      <p>Verified Credentials</p>
                    </div>
                    <div className="summary-card">
                      <div className="card-icon">📅</div>
                      <h3>{credentials.length > 0 ? '1' : '0'}</h3>
                      <p>Recently Issued</p>
                    </div>
                  </div>

                  <div className="recent-credentials">
                    <h3>Recent Credentials</h3>
                    {loading ? (
                      <p className="loading-text">Loading credentials...</p>
                    ) : credentials.length === 0 ? (
                      <p className="empty-text">No credentials available</p>
                    ) : (
                      <div className="credentials-mini-list">
                        {credentials.slice(0, 3).map((cred) => (
                          <div key={cred.id} className="mini-credential-item">
                            <div>
                              <strong>{cred.title}</strong>
                              <p>{cred.issuer}</p>
                            </div>
                            <span className="status-badge verified">
                              ✓ {cred.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </section>
          )}

          {/* My Credentials Tab */}
          {activeTab === 'credentials' && (
            <section className="tab-content">
              <div className="tab-header">
                <h2>My Credentials</h2>
                <p>All your issued and verified credentials</p>
              </div>

              {loading ? (
                <div className="loading-spinner">
                  <p>Loading credentials...</p>
                </div>
              ) : credentials.length === 0 ? (
                <div className="empty-state">
                  <p>No credentials yet</p>
                  <p className="empty-hint">
                    Credentials issued by institutions will appear here
                  </p>
                </div>
              ) : (
                <div className="credentials-grid">
                  {credentials.map((credential) => (
                    <CredentialCard
                      key={credential.id}
                      credential={credential}
                      onView={handleViewCredential}
                      onShare={handleShareCredential}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Share Credential Tab */}
          {activeTab === 'share' && (
            <section className="tab-content">
              <div className="tab-header">
                <h2>Share Credential</h2>
                <p>Select a credential to share with a verifier</p>
              </div>

              {credentials.length === 0 ? (
                <div className="empty-state">
                  <p>No credentials to share</p>
                </div>
              ) : (
                <div className="share-list">
                  {credentials.map((credential) => (
                    <div key={credential.id} className="share-item">
                      <div>
                        <h3>{credential.title}</h3>
                        <p>{credential.issuer}</p>
                      </div>
                      <button
                        onClick={() => handleShareCredential(credential)}
                        className="share-item-btn"
                      >
                        Generate Share Link
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <section className="tab-content">
              <div className="tab-header">
                <h2>Settings</h2>
                <p>Manage your wallet settings</p>
              </div>

              <div className="settings-list">
                <div className="setting-item">
                  <h3>Your DID</h3>
                  <p className="setting-value">{did || 'No DID created'}</p>
                </div>
                <div className="setting-item">
                  <h3>Total Credentials</h3>
                  <p className="setting-value">{credentials.length}</p>
                </div>
                <div className="setting-item">
                  <h3>Verified Credentials</h3>
                  <p className="setting-value">
                    {credentials.filter((c) => c.status === 'Verified').length}
                  </p>
                </div>
                <div className="setting-item">
                  <h3>Privacy</h3>
                  <p className="setting-desc">
                    Your data is stored locally and never shared without your
                    consent
                  </p>
                </div>
              </div>

              <div className="settings-actions">
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            </section>
          )}
        </main>
      </div>

      <ShareModal
        isOpen={shareModalOpen}
        credential={selectedCredential}
        onClose={() => setShareModalOpen(false)}
        onShare={handleShareConfirm}
      />
    </div>
  )
}

export default StudentWalletDashboard
