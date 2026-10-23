// Pet Attendant feeding data: weigh-ins, the standard feeding guide built
// from them, and the owner-supplied food left for boarding pets. Saved in
// localStorage until the backend has endpoints for these, so Front Desk's
// food supply alerts update as soon as an attendant records something.
import { notify, userAudience } from './notificationStore.js'

const WEIGHTS_KEY = 'pawsitive_pet_weights'
const FOOD_KEY = 'pawsitive_pet_food_supply'
export const PET_CARE_UPDATED_EVENT = 'pawsitive:pet-care-updated'

// Front Desk is alerted once the owner's food is projected to last this many days or fewer
export const FOOD_ALERT_DAYS = 2

const read = (key) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '{}')
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable — nothing else to update
  }
  window.dispatchEvent(new Event(PET_CARE_UPDATED_EVENT))
}

export const parseWeightKg = (weight) => {
  const value = Number.parseFloat(String(weight ?? '').replace(',', '.'))
  return Number.isFinite(value) && value > 0 ? value : null
}

/* ─── Weigh-ins ─── */
export const getPetWeight = (petKey) => read(WEIGHTS_KEY)[petKey] || null

export const setPetWeight = (petKey, { weightKg, recordedBy }) => {
  const weights = read(WEIGHTS_KEY)
  weights[petKey] = { weightKg, recordedBy, recordedAt: new Date().toISOString() }
  write(WEIGHTS_KEY, weights)
}

// The pet's most recent weight, whoever recorded it: the owner (pet profile
// edit, stamped with weightUpdatedAt) or Pawsitive staff (weigh-in). Lets
// the owner's pet profile update on its own after a staff weigh-in.
export const getLatestWeight = (pet) => {
  if (!pet) return null
  const staff = getPetWeight(String(pet.id))
  const ownerKg = parseWeightKg(pet.weight)
  const ownerAt = pet.weightUpdatedAt || null
  if (staff && (!ownerKg || !ownerAt || staff.recordedAt.slice(0, 10) >= String(ownerAt).slice(0, 10))) {
    return { weightKg: staff.weightKg, recordedAt: staff.recordedAt, recordedBy: staff.recordedBy, source: 'staff' }
  }
  if (ownerKg) return { weightKg: ownerKg, recordedAt: ownerAt, source: 'owner' }
  return null
}

/* ─── Feeding guide ───
   Standard daily energy guide: RER = 70 × kg^0.75 kcal, multiplied by a
   life-stage factor, then converted to grams of dry food (~3.5 kcal/g for
   dogs, ~3.8 kcal/g for cats). Puppies/kittens eat 3 meals a day, adults 2. */
const LIFE_STAGE = {
  dog: { young: 2.5, adult: 1.6, senior: 1.4, kcalPerGram: 3.5 },
  cat: { young: 2.5, adult: 1.2, senior: 1.1, kcalPerGram: 3.8 },
}

export const petAgeInYears = (pet) => {
  if (pet?.birthdate) {
    const born = new Date(pet.birthdate)
    if (!Number.isNaN(born.getTime())) return (Date.now() - born.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  }
  const parsed = Number.parseFloat(String(pet?.age ?? ''))
  return Number.isFinite(parsed) ? parsed : null
}

export const computeFeedingGuide = ({ type, weightKg, ageYears }) => {
  if (!weightKg) return null
  const species = String(type || '').toLowerCase().includes('cat') ? 'cat' : 'dog'
  const guide = LIFE_STAGE[species]
  let stage = 'adult'
  if (ageYears != null && ageYears < 1) stage = 'young'
  else if (ageYears != null && ageYears >= 7) stage = 'senior'
  const kcalPerDay = 70 * weightKg ** 0.75 * guide[stage]
  const gramsPerDay = Math.round(kcalPerDay / guide.kcalPerGram)
  const mealsPerDay = stage === 'young' ? 3 : 2
  return {
    species,
    stage,
    kcalPerDay: Math.round(kcalPerDay),
    gramsPerDay,
    mealsPerDay,
    gramsPerServing: Math.round(gramsPerDay / mealsPerDay),
  }
}

/* ─── Owner's own food + feeding instructions ───
   When the owner brings the pet's own food, their per-meal amount is what
   the attendant serves; the weight-based guide is only the fallback (and a
   sanity check). */
const OWNER_FOOD_KEY = 'pawsitive_pet_owner_food'

export const getOwnerFood = (petKey) => read(OWNER_FOOD_KEY)[petKey] || null

export const setOwnerFood = (petKey, { foodName, gramsPerMeal, mealsPerDay, recordedBy }) => {
  const all = read(OWNER_FOOD_KEY)
  all[petKey] = { foodName: (foodName || '').trim(), gramsPerMeal, mealsPerDay, recordedBy, recordedAt: new Date().toISOString() }
  write(OWNER_FOOD_KEY, all)
}

// What the attendant actually serves: owner's instructions first, else the guide
export const effectiveFeeding = (ownerFood, guide) => {
  if (ownerFood?.gramsPerMeal && ownerFood?.mealsPerDay) {
    return {
      source: 'owner',
      gramsPerServing: ownerFood.gramsPerMeal,
      mealsPerDay: ownerFood.mealsPerDay,
      gramsPerDay: ownerFood.gramsPerMeal * ownerFood.mealsPerDay,
    }
  }
  if (guide) return { source: 'guide', gramsPerServing: guide.gramsPerServing, mealsPerDay: guide.mealsPerDay, gramsPerDay: guide.gramsPerDay }
  return null
}

/* ─── Owner-supplied food count ─── */
export const getFoodSupplies = () => Object.values(read(FOOD_KEY))
export const getFoodSupply = (petKey) => read(FOOD_KEY)[petKey] || null

export const setFoodSupply = (petKey, { petName, ownerName, contactNo, foodName, foodLeftGrams, gramsPerDay, recordedBy }) => {
  const supplies = read(FOOD_KEY)
  supplies[petKey] = {
    petKey,
    petName,
    ownerName,
    contactNo,
    foodName: foodName || '',
    foodLeftGrams,
    gramsPerDay,
    recordedBy,
    recordedAt: new Date().toISOString(),
    // A fresh count (e.g. owner dropped off more food) resets the alert
    customerNotifiedAt: null,
    customerNotifiedBy: null,
  }
  write(FOOD_KEY, supplies)
  const days = gramsPerDay ? foodLeftGrams / gramsPerDay : null
  if (days != null && days <= FOOD_ALERT_DAYS) {
    notify({ audience: 'frontdesk', title: 'Pet food running low', body: `${petName}'s food from ${ownerName || 'the owner'} lasts about ${days.toFixed(1)} day(s) — ask the owner to restock.`, link: 'Dashboard' })
    notify({ audience: userAudience(ownerName), title: `${petName}'s food is running low`, body: `The food you left lasts about ${days.toFixed(1)} more day(s). Please bring more on your next visit.`, link: null })
  }
}

// Accounts for meals eaten since the attendant last counted the food
export const projectedFoodLeft = (record) => {
  if (!record?.gramsPerDay) return record?.foodLeftGrams ?? 0
  const daysSince = (Date.now() - new Date(record.recordedAt).getTime()) / (24 * 60 * 60 * 1000)
  return Math.max(0, record.foodLeftGrams - daysSince * record.gramsPerDay)
}

export const projectedDaysLeft = (record) => {
  if (!record?.gramsPerDay) return null
  return projectedFoodLeft(record) / record.gramsPerDay
}

export const getFoodAlerts = () => getFoodSupplies()
  .filter((record) => {
    const days = projectedDaysLeft(record)
    return days != null && days <= FOOD_ALERT_DAYS
  })
  .sort((a, b) => projectedDaysLeft(a) - projectedDaysLeft(b))

export const markFoodAlertNotified = (petKey, notifiedBy) => {
  const supplies = read(FOOD_KEY)
  if (!supplies[petKey]) return
  supplies[petKey] = { ...supplies[petKey], customerNotifiedAt: new Date().toISOString(), customerNotifiedBy: notifiedBy || 'Front Desk' }
  write(FOOD_KEY, supplies)
}

// Re-runs `callback` whenever weights or food supply change, in this tab or another one
export const subscribeToPetCare = (callback) => {
  const onStorage = (e) => { if ([WEIGHTS_KEY, FOOD_KEY, OWNER_FOOD_KEY].includes(e.key)) callback() }
  window.addEventListener(PET_CARE_UPDATED_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(PET_CARE_UPDATED_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}
