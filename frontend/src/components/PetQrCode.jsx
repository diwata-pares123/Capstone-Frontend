import { useMemo } from 'react'
import { BarcodeFormat, QRCodeWriter } from '@zxing/library'

// Same text the Pet QR Scanner reads for pets with no backend-issued code, so
// the pet ID inside keeps every code unique and scannable.
const petQrText = (pet) => `Pet ID: ${pet.id} | Name: ${pet.name}`

// Shows the backend-issued QR image when there is one, otherwise draws one here.
const PetQrCode = ({ pet }) => {
  const generated = useMemo(() => {
    if (pet.qrCode) return null
    const matrix = new QRCodeWriter().encode(petQrText(pet), BarcodeFormat.QR_CODE, 0, 0, new Map())
    const size = matrix.getWidth()
    let path = ''
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        if (matrix.get(x, y)) path += `M${x} ${y}h1v1h-1z`
      }
    }
    return { size, path }
  }, [pet.id, pet.name, pet.qrCode])

  if (pet.qrCode) return <img src={pet.qrCode} alt={`QR code for ${pet.name}`} />

  return (
    <svg viewBox={`0 0 ${generated.size} ${generated.size}`} role="img" aria-label={`QR code for ${pet.name}`} shapeRendering="crispEdges">
      <path d={generated.path} fill="#000000" />
    </svg>
  )
}

export default PetQrCode
