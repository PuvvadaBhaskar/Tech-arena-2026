import { useState, useEffect } from 'react'
import { getWalletCredentials } from '../services/api'

// Mock credential data for fallback
const MOCK_CREDENTIALS = [
  {
    id: 1,
    title: 'B.Tech Degree',
    issuer: 'VVIT College',
    date: '2026-05-10',
    status: 'Verified',
    degree: 'Bachelor of Technology',
  },
  {
    id: 2,
    title: 'AI Specialization',
    issuer: 'Tech Institute',
    date: '2026-03-15',
    status: 'Verified',
    degree: 'Specialization Certificate',
  },
  {
    id: 3,
    title: 'Internship Certificate',
    issuer: 'Tech Corp',
    date: '2025-12-20',
    status: 'Verified',
    degree: 'Internship Completion',
  },
]

function useCredentials(did) {
  const [credentials, setCredentials] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCredentials = async () => {
      if (!did) {
        setCredentials(MOCK_CREDENTIALS)
        return
      }

      setLoading(true)
      setError('')

      try {
        const response = await getWalletCredentials(did)
        const data = response.data

        const credentialList = Array.isArray(data)
          ? data
          : data.credentials || MOCK_CREDENTIALS

        setCredentials(credentialList.length > 0 ? credentialList : MOCK_CREDENTIALS)
      } catch {
        setError('Failed to fetch credentials. Using local data.')
        setCredentials(MOCK_CREDENTIALS)
      } finally {
        setLoading(false)
      }
    }

    fetchCredentials()
  }, [did])

  return { credentials, loading, error }
}

export default useCredentials
