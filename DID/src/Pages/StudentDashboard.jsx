import { useEffect, useMemo, useState } from 'react'
import Alert from '../components/Alert'
import CertificateCard from '../components/CertificateCard'
import {
  createDid,
  getWalletCredentials,
  shareCredentialPresentation,
} from '../services/api'

function StudentDashboard() {
  const [did, setDid] = useState(() => localStorage.getItem('studentDid') || '')
  const [certificates, setCertificates] = useState([])
  const [selectedCredentialId, setSelectedCredentialId] = useState('')
  const [verifierId, setVerifierId] = useState('')

  const [creatingDid, setCreatingDid] = useState(false)
  const [loadingCertificates, setLoadingCertificates] = useState(false)
  const [sharingCredential, setSharingCredential] = useState(false)

  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const selectedCredential = useMemo(
    () =>
      certificates.find(
        (item) =>
          (item.id || item.credentialId || item.name) === selectedCredentialId,
      ),
    [certificates, selectedCredentialId],
  )

  // Keep DID in localStorage so users don't lose identity on refresh.
  useEffect(() => {
    if (did) {
      localStorage.setItem('studentDid', did)
    }
  }, [did])

  useEffect(() => {
    const fetchCertificates = async () => {
      if (!did) {
        setCertificates([])
        return
      }

      setLoadingCertificates(true)
      setErrorMessage('')

      try {
        const response = await getWalletCredentials(did)
        const list = Array.isArray(response.data)
          ? response.data
          : response.data.credentials || []

        setCertificates(list)
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || 'Failed to fetch certificates.',
        )
      } finally {
        setLoadingCertificates(false)
      }
    }

    fetchCertificates()
  }, [did])

  const handleCreateDid = async () => {
    setCreatingDid(true)
    setSuccessMessage('')
    setErrorMessage('')

    try {
      const response = await createDid({})
      const newDid = response.data.did || response.data.identifier || ''

      if (!newDid) {
        throw new Error('DID was not returned by the backend.')
      }

      setDid(newDid)
      setSelectedCredentialId('')
      setSuccessMessage('Identity created successfully.')
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || error.message || 'Could not create DID.',
      )
    } finally {
      setCreatingDid(false)
    }
  }

  const handleShareCredential = async () => {
    if (!did || !selectedCredential) {
      setErrorMessage('Please create DID and select a certificate first.')
      return
    }

    setSharingCredential(true)
    setSuccessMessage('')
    setErrorMessage('')

    try {
      await shareCredentialPresentation({
        did,
        verifierId,
        credentialId: selectedCredentialId,
        credential: selectedCredential,
      })

      setSuccessMessage('Credential shared with verifier successfully.')
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Failed to share credential.',
      )
    } finally {
      setSharingCredential(false)
    }
  }

  return (
    <section className="container page-grid">
      <div className="panel">
        <h2>Student Dashboard</h2>
        <p className="muted">
          Create your decentralized identity, view issued credentials, and share
          one securely.
        </p>

        <div className="row-wrap">
          <button
            type="button"
            className="primary-btn"
            onClick={handleCreateDid}
            disabled={creatingDid}
          >
            {creatingDid ? 'Creating DID...' : 'Create Identity (DID)'}
          </button>
        </div>

        <div className="did-box">
          <span className="label">Your DID</span>
          <p>{did || 'No DID created yet.'}</p>
        </div>

        <Alert type="success" message={successMessage} />
        <Alert type="error" message={errorMessage} />
      </div>

      <div className="panel">
        <h2>My Certificates</h2>
        {loadingCertificates && <p className="muted">Loading certificates...</p>}

        {!loadingCertificates && certificates.length === 0 && (
          <p className="muted">No certificates found for this DID.</p>
        )}

        <div className="certificate-grid">
          {certificates.map((certificate, index) => {
            const key =
              certificate.id ||
              certificate.credentialId ||
              `${certificate.name}-${certificate.year}-${index}`
            const value =
              certificate.id || certificate.credentialId || certificate.name

            return (
              <CertificateCard
                key={key}
                certificate={certificate}
                isSelected={selectedCredentialId === value}
                onSelect={setSelectedCredentialId}
              />
            )
          })}
        </div>

        <div className="share-row">
          <input
            type="text"
            placeholder="Optional verifier DID / ID"
            value={verifierId}
            onChange={(event) => setVerifierId(event.target.value)}
          />
          <button
            type="button"
            className="secondary-btn"
            onClick={handleShareCredential}
            disabled={sharingCredential || certificates.length === 0}
          >
            {sharingCredential ? 'Sharing...' : 'Share Credential'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default StudentDashboard
