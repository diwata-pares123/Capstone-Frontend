import { Bird, Cat, Dog, Fish, PawPrint, Rabbit, Rat } from 'lucide-react'

const PET_COLORS = [
  '#f7e8cd', // Cream
  '#e2f0cb', // Light green
  '#ffdac1', // Peach
  '#e0bbe4', // Light purple
  '#c1e1dc', // Light teal
  '#ffb7b2', // Light coral
  '#d5e1df', // Soft grey
  '#fde2e4', // Soft pink
]

// Fallback avatar background/icon color shown when a pet has no photo.
export const getPetTypeStyle = (type) => {
  const t = (type || '').toLowerCase()
  if (t.includes('dog')) return { background: '#e6f6e8', color: '#2e7d32' }
  if (t.includes('cat')) return { background: '#fef9e7', color: '#b8860b' }
  return { background: '#f3f4f6', color: '#8a9bb0' }
}

export const getPetColor = (identifier) => {
  if (!identifier) return PET_COLORS[0]
  const str = String(identifier)
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return PET_COLORS[Math.abs(hash) % PET_COLORS.length]
}

export const PawIcon = (props) => <PawPrint {...props} />

// Sidebar icon for every staff view's Pet Profiles tab, so it looks the same everywhere
export const PetProfilesNavIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="4" r="2" />
    <circle cx="18" cy="8" r="2" />
    <circle cx="20" cy="16" r="2" />
    <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
  </svg>
)

export const PetIcon = ({ type, breed, size = 24, className, style, ...props }) => {
  const t = (type || '').toLowerCase()

  // SVGs default to display:inline, which leaves a baseline gap below the icon
  // and makes it sit visually high inside flex-centered circular avatars.
  const iconProps = { size, className, style: { display: 'block', ...style }, ...props }

  if (t.includes('cat')) return <Cat {...iconProps} />
  if (t.includes('bird')) return <Bird {...iconProps} />
  if (t.includes('rabbit') || t.includes('bunny')) return <Rabbit {...iconProps} />
  if (t.includes('hamster') || t.includes('rodent')) return <Rat {...iconProps} />
  if (t.includes('fish')) return <Fish {...iconProps} />
  
  // Default to Dog
  return <Dog {...iconProps} />
}

export const formatPetAge = (age) => {
  if (!age) return ''
  const trimmed = String(age).trim()
  
  // Try to match standard formats like '2y', '2 years', '2 year', '2 yrs'
  const matchYears = trimmed.match(/^(\d+)\s*(?:y|years?|yrs?)$/i)
  if (matchYears) {
    const num = parseInt(matchYears[1], 10)
    return `${num} ${num === 1 ? 'year' : 'years'} old`
  }

  // Try to match formats like '4m', '4 months', '4 month', '4 mos'
  const matchMonths = trimmed.match(/^(\d+)\s*(?:m|months?|mos?)$/i)
  if (matchMonths) {
    const num = parseInt(matchMonths[1], 10)
    return `${num} ${num === 1 ? 'month' : 'months'} old`
  }

  // If already ends with "old", just return it
  if (trimmed.toLowerCase().endsWith('old')) {
    return trimmed
  }

  // If it contains "years" or "months", append "old"
  if (trimmed.match(/(?:years?|months?)$/i)) {
    return `${trimmed} old`
  }

  return trimmed
}

// Whole years/months/weeks between a YYYY-MM-DD birthdate and today, or null
// when there's no usable birthdate.
export const ageFromBirthdate = (birthdate, today = new Date()) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(birthdate || '')
  if (!m) return null
  const born = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  if (Number.isNaN(born.getTime()) || born > today) return null
  let months = (today.getFullYear() - born.getFullYear()) * 12 + (today.getMonth() - born.getMonth())
  if (today.getDate() < born.getDate()) months -= 1
  const days = Math.floor((today - born) / 86400000)
  return { years: Math.floor(months / 12), months: months % 12, totalMonths: months, weeks: Math.floor(days / 7) }
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Age text that stays current on its own: worked out from the birthdate every
// time it's shown, falling back to the stored age only when there's no birthdate.
export const getPetAge = (pet) => {
  const age = ageFromBirthdate(pet?.birthdate)
  if (!age) return formatPetAge(pet?.age)
  if (age.years >= 1) {
    return age.months > 0 ? `${plural(age.years, 'year')}, ${plural(age.months, 'month')} old` : `${plural(age.years, 'year')} old`
  }
  if (age.totalMonths >= 1) return `${plural(age.totalMonths, 'month')} old`
  return age.weeks >= 1 ? `${plural(age.weeks, 'week')} old` : 'Less than a week old'
}

// Age in decimal years (one decimal place) for APIs that take a number
export const getPetAgeYears = (birthdate) => {
  const age = ageFromBirthdate(birthdate)
  return age ? Math.round((age.totalMonths / 12) * 10) / 10 : null
}

// Weight with a unit, whether it was stored as "25 kg" or just 8.5
export const formatPetWeight = (weight) => {
  if (weight === null || weight === undefined || weight === '') return ''
  const text = String(weight).trim()
  return /^\d+(\.\d+)?$/.test(text) ? `${text} kg` : text
}

export default PetIcon
