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

export default PetIcon
