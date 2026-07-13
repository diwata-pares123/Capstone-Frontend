import { useState, useEffect } from 'react'

const STORAGE_KEY = 'pawsitive-promotions'

export const defaultPromotions = [
  {
    image: '/promo.png',
    alt: 'Grand Opening',
    heading: "Head's Up, Pawrents!",
    text: "Paw's Up! The Wait is Over! Celebrate our Grand Opening with exclusive deals, paw casting, and new learnings — an unforgettable day your furry family can't miss!",
    btnText: 'Learn More',
    services: ['pawlor', 'pawtel'],
  },
  {
    image: '/promo2.png',
    alt: 'Summer Grooming Sale',
    heading: 'Summer Glow-Up!',
    text: 'Beat the heat with our Summer Grooming Package — 20% off full spa treatments for dogs and cats all season long!',
    btnText: 'Book Now',
    services: ['pawlor'],
  },
  {
    image: '/promo3.png',
    alt: 'Referral Rewards',
    heading: 'Refer & Reward',
    text: 'Invite a fellow pawrent and you both get ₱500 off your next visit. The more friends, the more savings!',
    btnText: 'Invite Friends',
    services: ['shop', 'pawtel'],
  },
  {
    image: '/promo4.png',
    alt: 'Pawtel Weekend Stay',
    heading: 'Weekend Paw-cation',
    text: 'Leave your worries behind! Enjoy a free wellness check with every 2-night stay at Pawtel this month.',
    btnText: 'Reserve a Room',
    services: ['pawtel'],
  },
]

const loadPromotions = () => {
  if (typeof window === 'undefined') return defaultPromotions
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultPromotions
    const parsed = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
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
