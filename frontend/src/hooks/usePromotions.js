import { useState, useEffect } from 'react'

const STORAGE_KEY = 'pawsitive-promotions-v6'

export const defaultPromotions = [
  {
    image: '/opening.jpg',
    alt: 'Grand Opening Celebration',
    heading: "PAW'S UP! IT'S OUR GRAND OPENING!",
    text: "Celebrate with us! Exclusive deals, paw casting, new learnings, and a grand opening you can't miss — 09.28.2025, 9:00 AM to 12:00 NN.",
    btnText: 'See Services',
    services: [],
    requiresAuth: false,
  },
  {
    image: '/2days.jpg',
    alt: "Let's Pawty Countdown",
    heading: "LET'S PAWTY!",
    text: "The countdown is on! Don't just hear about it, be part of it — mark your calendars for 09.28.2025, 9:00 AM to 12:00 NN.",
    btnText: 'See Services',
    services: [],
    requiresAuth: false,
  },
  {
    image: '/training.jpg',
    alt: 'Pawsitive Pet Training by Paw Print Academy',
    heading: 'PAWSITIVE PET TRAINING',
    text: 'Building better behavior with love, patience, and positive vibes! Let our Paw Print Academy trainers turn your furbaby into their best-behaved self, one paw-sitive step at a time.',
    btnText: 'Book Now',
    services: ['pawcademy'],
    requiresAuth: false,
  },
  {
    image: '/details.jpg',
    alt: 'Pawsitive Services Overview',
    heading: 'THE ULTI-MUTT PLACE FOR YOUR FURRY FRIENDS!',
    text: 'Vet consultation, grooming & hygiene, pet hotel, pet training, and pet essentials — everything your furbaby needs, all in one pawsitively amazing place.',
    btnText: 'See Services',
    services: [],
    requiresAuth: false,
  },
]

const loadPromotions = () => {
  if (typeof window === 'undefined') return defaultPromotions
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultPromotions
    const parsed = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed
    }
    return defaultPromotions
  } catch (err) {
    console.error('Failed to load promotions from localStorage:', err)
    return defaultPromotions
  }
}

export const usePromotions = () => {
  const [promotions, setPromotions] = useState(loadPromotions)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(promotions))
    } catch (err) {
      console.error('Failed to save promotions to localStorage:', err)
    }
  }, [promotions])

  return [promotions, setPromotions]
}
