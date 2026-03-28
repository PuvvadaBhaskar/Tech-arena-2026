import { useState } from 'react'
import Alert from '../components/Alert'
import { verifyCredential } from '../services/api'

function VerifierPage() {
  const [credentialInput, setCredentialInput] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationState, setVerificationState] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleVerify = async (event) => {
    event.preventDefault()

    if (!credentialInput.trim()) {
      setErrorMessage('Please enter a credential or credential ID.')
      setVerificationState(null)
      return
    }

    setIsVerifying(true)
    setErrorMessage('')

    try {
      const response = await verifyCredential({
        credential: credentialInput,
      })

      const isValid =
        response.data?.isValid ??
        response.data?.valid ??
        response.data?.status === 'valid'

      setVerificationState(Boolean(isValid))
    } catch (error) {
      setVerificationState(false)
      setErrorMessage(error.response?.data?.message || 'Verification failed.')
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <section className="container single-panel-page">
      <div className="panel">
        <h2>Verifier Page</h2>
        <p className="muted">Validate a credential shared by a student.</p>

        <form className="form-grid" onSubmit={handleVerify}>
          <label htmlFor="credential">Credential (or ID)</label>
          <input
            id="credential"
            value={credentialInput}
            onChange={(event) => setCredentialInput(event.target.value)}
            placeholder="Paste credential JSON or credential ID"
            required
          />

          <button type="submit" className="primary-btn" disabled={isVerifying}>
            {isVerifying ? 'Verifying...' : 'Verify'}
          </button>
        </form>

        {verificationState === true && (
          <div className="result valid">Valid Credential</div>
        )}

        {verificationState === false && (
          <div className="result invalid">Invalid Credential</div>
        )}

        <Alert type="error" message={errorMessage} />
      </div>
    </section>
  )
}

export default VerifierPage
