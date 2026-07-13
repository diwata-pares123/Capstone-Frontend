import { useState, useEffect } from 'react'

const STORAGE_KEY = 'pawsitive-feedbacks'

export const defaultFeedbacks = [
  { name: 'Vic Aquino', stars: 5, text: 'Diet Restrictions were followed, will definitely come back!' },
  { name: 'Sally Tsui', stars: 5, text: 'Poppy can now do tricks!!! Thank you Pawsitive!' },
  { name: 'Philip Gonzales', stars: 5, text: 'Always love the vets for taking care of my cats :)' },
  { name: 'Patrick Guzman', stars: 4, text: "My pet's essentials are bought here, can vouch!" },
  { name: 'Romeo Jacobo', stars: 5, text: 'Booking services for my pets were quick and easy' },
  { name: 'Troy Dela Cruz', stars: 5, text: 'Found my go-to groomers for my doggies !!!' },
]

const loadFeedbacks = () => {
  if (typeof window === 'undefined') return defaultFeedbacks
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultFeedbacks
    const parsed = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
    return defaultFeedbacks
  } catch (err) {
    console.error('Failed to load feedbacks from localStorage:', err)
    return defaultFeedbacks
  }
}

export const useFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState(loadFeedbacks)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks))
    } catch (err) {
      console.error('Failed to save feedbacks to localStorage:', err)
    }
  }, [feedbacks])

  return [feedbacks, setFeedbacks]
}
