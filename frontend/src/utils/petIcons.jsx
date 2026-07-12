import { Bird, Cat, Dog, Fish, PawPrint, Rabbit, Rat } from 'lucide-react'

export const PawIcon = (props) => <PawPrint {...props} />

export const PetIcon = ({ type, ...props }) => {
  const t = (type || '').toLowerCase()
  if (t.includes('cat')) return <Cat {...props} />
  if (t.includes('bird')) return <Bird {...props} />
  if (t.includes('rabbit') || t.includes('bunny')) return <Rabbit {...props} />
  if (t.includes('hamster') || t.includes('rodent')) return <Rat {...props} />
  if (t.includes('fish')) return <Fish {...props} />
  return <Dog {...props} />
}

export default PetIcon
