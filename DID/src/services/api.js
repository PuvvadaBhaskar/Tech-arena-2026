import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:1437',
})

const jsonConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
}

// User endpoints
export const createUser = (payload) => api.post('/api/users', payload, jsonConfig)
export const getAllUsers = () => api.get('/api/users')
export const getUserById = (id) => api.get(`/api/users/${encodeURIComponent(id)}`)
export const updateUserById = (id, payload) =>
  api.put(`/api/users/${encodeURIComponent(id)}`, payload, jsonConfig)
export const deleteUserById = (id) =>
  api.delete(`/api/users/${encodeURIComponent(id)}`)

// Auth endpoints
export const registerUser = (payload) => api.post('/api/auth/register', payload, jsonConfig)
export const loginUser = (payload) => api.post('/api/auth/login', payload, jsonConfig)
export const verifyEmail = (payload) => api.post('/api/auth/verify-email', payload, jsonConfig)
export const resendVerificationEmail = (payload) => api.post('/api/auth/resend-verification', payload, jsonConfig)
export const forgotPassword = (payload) => api.post('/api/auth/forgot-password', payload, jsonConfig)
export const resetPassword = (payload) => api.post('/api/auth/reset-password', payload, jsonConfig)

// DID endpoints
export const createDid = (payload = {}) =>
  api.post('/api/did/create', payload, jsonConfig)
export const getDidByValue = (did) =>
  api.get(`/api/did/${encodeURIComponent(did)}`)
export const updateDidByValue = (did, payload) =>
  api.put(`/api/did/${encodeURIComponent(did)}`, payload, jsonConfig)
export const deleteDidByValue = (did) =>
  api.delete(`/api/did/${encodeURIComponent(did)}`)

// Issuer / presentation / verification endpoints
export const issueCredential = (payload) =>
  api.post('/api/issuer/issue', payload, jsonConfig)
export const updateIssuerById = (id, payload) =>
  api.put(`/api/issuer/${encodeURIComponent(id)}`, payload, jsonConfig)
export const deleteIssuerById = (id) =>
  api.delete(`/api/issuer/${encodeURIComponent(id)}`)
export const shareCredentialPresentation = (payload) =>
  api.post('/api/presentation', payload, jsonConfig)
export const verifyCredential = (payload) =>
  api.post('/api/verify', payload, jsonConfig)
export const revokeCredential = (payload) =>
  api.post('/api/revoke', payload, jsonConfig)
export const updateRevokeByHash = (hash, payload) =>
  api.put(`/api/revoke/${encodeURIComponent(hash)}`, payload, jsonConfig)
export const deleteRevokeByHash = (hash) =>
  api.delete(`/api/revoke/${encodeURIComponent(hash)}`)

// Wallet endpoints
export const getWalletCredentials = (did) =>
  api.get(`/api/wallet/${encodeURIComponent(did)}`)
export const getWalletCredentialsActive = (did) =>
  api.get(`/api/wallet/active/${encodeURIComponent(did)}`)

export default api
