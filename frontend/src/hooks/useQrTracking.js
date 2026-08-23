import { useState, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import {
  registerPet as registerPetApi,
  generateQrCode,
  lookupQrCode,
  checkIn,
} from '../services/qrTrackingService.js'

export function useQrTracking() {
  const { accessToken } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const withAuth = async (fn) => {
    if (!accessToken) throw new Error('Not authenticated')
    setLoading(true)
    setError(null)
    try {
      return await fn(accessToken)
    } catch (err) {
      setError(err.message || 'Request failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const registerPet = useCallback(
    (petData) =>
      withAuth((token) => registerPetApi({ token, ...petData })),
    [accessToken]
  )

  const generateQr = useCallback(
    (pet_id) =>
      withAuth((token) => generateQrCode({ token, pet_id })),
    [accessToken]
  )

  const lookup = useCallback(
    (qr_string) =>
      withAuth((token) => lookupQrCode({ token, qr_string })),
    [accessToken]
  )

  const checkInPet = useCallback(
    (qr_string, service_request_id) =>
      withAuth((token) =>
        checkIn({ token, qr_string, service_request_id })
      ),
    [accessToken]
  )

  return {
    registerPet,
    generateQr,
    lookup,
    checkIn: checkInPet,
    loading,
    error,
  }
}
