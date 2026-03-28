import { useMemo, useState } from 'react'

function ShareModal({ isOpen, credential, onClose, onShare }) {
  const [isCopied, setIsCopied] = useState(false)

  const shareLink = useMemo(() => {
    if (!credential) {
      return ''
    }

    const baseId = String(credential.id || credential.title || 'credential')
    const safeId = baseId.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    return `https://verify.did.local/share/${safeId || 'credential'}`
  }, [credential])

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleShare = () => {
    if (onShare) {
      onShare(credential, shareLink)
    }
    setIsCopied(false)
    onClose()
  }

  const handleClose = () => {
    setIsCopied(false)
    onClose()
  }

  if (!isOpen || !credential) return null

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Share Credential</h2>
          <button
            className="modal-close"
            onClick={handleClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-subtitle">
            <strong>{credential.title}</strong> from {credential.issuer}
          </p>

          <div className="share-info">
            <p className="info-text">
              ⓘ Only required data will be shared. The verifier will not see your
              full identity.
            </p>
          </div>

          <div className="qr-section">
            <p className="section-label">QR Code</p>
            <div className="qr-placeholder">
              <div className="qr-box">📱</div>
              <p className="qr-text">Scan to verify credential</p>
            </div>
          </div>

          <div className="link-section">
            <p className="section-label">Share Link</p>
            <div className="link-input-group">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="link-input"
              />
              <button onClick={handleCopyLink} className="copy-btn">
                {isCopied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="modal-actions">
            <button onClick={handleClose} className="btn-cancel">
              Cancel
            </button>
            <button onClick={handleShare} className="btn-confirm">
              Generate Share Link
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShareModal
