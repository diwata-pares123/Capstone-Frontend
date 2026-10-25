// Pure, stateless pet-care math: no backend equivalent needed (deterministic
// formulas from a weight/age/species already available on the pet record
// or a fetched food-supply record), so these stay local. The actual
// weigh-in/feeding-instructions/food-supply data itself is now real --
// see services/petCareService.js.

export const parseWeightKg = (weight) => {
  const value = Number.parseFloat(String(weight ?? '').replace(',', '.'))
  return Number.isFinite(value) && value > 0 ? value : null
}

// Front Desk is alerted once the owner's food is projected to last this many days or fewer
export const FOOD_ALERT_DAYS = 2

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

// Accounts for meals eaten since the attendant last counted the food.
// `record` is the client-mapped shape: { foodLeftGrams, gramsPerDay, recordedAt }.
export const projectedFoodLeft = (record) => {
  if (!record?.gramsPerDay) return record?.foodLeftGrams ?? 0
  const daysSince = (Date.now() - new Date(record.recordedAt).getTime()) / (24 * 60 * 60 * 1000)
  return Math.max(0, record.foodLeftGrams - daysSince * record.gramsPerDay)
}

export const projectedDaysLeft = (record) => {
  if (!record?.gramsPerDay) return null
  return projectedFoodLeft(record) / record.gramsPerDay
}
