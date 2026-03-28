function WalletNavbar({ did, onLogout }) {
  // Shortened DID display (first 10 + last 5 chars)
  const shortDid = did
    ? `${did.substring(0, 12)}...${did.substring(did.length - 5)}`
    : 'No DID'

  return (
    <nav className="wallet-navbar">
      <div className="wallet-navbar-container">
        <div className="wallet-navbar-brand">
          <h1>DID Student Wallet</h1>
        </div>

        <div className="wallet-navbar-center">
          <span className="wallet-did-display">
            <strong>Your DID:</strong> {shortDid}
          </span>
        </div>

        <div className="wallet-navbar-actions">
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default WalletNavbar
