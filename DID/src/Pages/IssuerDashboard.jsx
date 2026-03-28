import { useState } from 'react'
import Alert from '../components/Alert'
import { issueCredential } from '../services/api'

const initialForm = {
  studentDid: '',
  name: '',
  degree: '',
  year: '',
}

function IssuerDashboard() {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSuccessMessage('')
    setErrorMessage('')

    try {
      await issueCredential({
        studentDid: formData.studentDid,
        name: formData.name,
        degree: formData.degree,
        year: formData.year,
      })

      setSuccessMessage('Certificate issued successfully.')
      setFormData(initialForm)
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Failed to issue certificate.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="container single-panel-page">
      <div className="panel">
        <h2>College (Issuer) Dashboard</h2>
        <p className="muted">Issue a verifiable credential to a student DID.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label htmlFor="studentDid">Student DID</label>
          <input
            id="studentDid"
            name="studentDid"
            value={formData.studentDid}
            onChange={handleChange}
            placeholder="did:example:12345"
            required
          />

          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Student Name"
            required
          />

          <label htmlFor="degree">Degree</label>
          <input
            id="degree"
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            placeholder="B.Tech Computer Science"
            required
          />

          <label htmlFor="year">Year</label>
          <input
            id="year"
            name="year"
            type="number"
            min="1900"
            max="2100"
            value={formData.year}
            onChange={handleChange}
            placeholder="2026"
            required
          />

          <button type="submit" className="primary-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Issuing...' : 'Issue Certificate'}
          </button>
        </form>

        <Alert type="success" message={successMessage} />
        <Alert type="error" message={errorMessage} />
      </div>
    </section>
  )
}

export default IssuerDashboard
