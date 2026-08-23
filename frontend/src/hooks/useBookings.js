import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import {
  listBookings,
  submitBooking as submitBookingApi,
  confirmBooking,
  submitWaiver,
} from '../services/bookingService.js'

export function useBookings(date) {
  const { accessToken } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchBookings = useCallback(async () => {
    if (!accessToken) return
    setLoading(true)
    setError(null)
    try {
      const res = await listBookings({ token: accessToken, date })
      setBookings(res.data || [])
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings')
    } finally {
      setLoading(false)
    }
  }, [accessToken, date])

  const submitBooking = useCallback(
    async (payload) => {
      if (!accessToken) throw new Error('Not authenticated')
      const res = await submitBookingApi({ token: accessToken, ...payload })
      await fetchBookings()
      return res
    },
    [accessToken, fetchBookings]
  )

  const confirm = useCallback(
    async (booking_id) => {
      if (!accessToken) throw new Error('Not authenticated')
      const res = await confirmBooking({ token: accessToken, booking_id })
      await fetchBookings()
      return res
    },
    [accessToken, fetchBookings]
  )

  const waive = useCallback(
    async (payload) => {
      if (!accessToken) throw new Error('Not authenticated')
      return submitWaiver({ token: accessToken, ...payload })
    },
    [accessToken]
  )

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  return {
    bookings,
    loading,
    error,
    refresh: fetchBookings,
    submitBooking,
    confirmBooking: confirm,
    submitWaiver: waive,
  }
}
