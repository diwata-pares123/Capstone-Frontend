// GET /qr-tracking pets list (listAllPets) -> the pet shape the Pet Profiles
// pages use. Shared by the Manager and Frontdesk Pet Profiles tabs.
export const mapApiPet = (p) => ({
  id: p.pet_id,
  name: p.name,
  breed: p.breed || '',
  type: p.species || '',
  sex: p.sex || '',
  age: p.age,
  weight: p.weight_kg,
  image: p.photo_url || '',
  qrCode: p.qr_code_url || '',
  birthdate: p.birthdate || '',
  vaccinationRecords: p.vaccination_status || '',
  socialPreference: p.social_preference || '',
  dietaryRestrictions: p.dietary_restrictions || '',
  allergies: p.allergies || '',
  medications: p.medications || '',
  disability: '', // no real backend field for this
  temperament: p.temperament || '',
  triggers: p.triggers || '',
  compatibility: p.compatibility || '',
  ownerName: p.owner_name || '',
  contactNo: p.owner_contact_number || '',
})

export const mapOwnerApiPets = (apiPets, cachedPets = []) => {
  const cachedImages = new Map(
    cachedPets.filter((pet) => pet?.id && pet?.image).map((pet) => [String(pet.id), pet.image]),
  )

  return apiPets.map((p) => ({
    id: p.pet_id,
    name: p.name || '',
    breed: p.breed || '',
    type: p.species || '',
    age: p.age ?? '',
    weight: p.weight_kg ?? '',
    sex: p.sex || '',
    vaccinationRecords: p.vaccination_status || '',
    allergies: p.allergies || '',
    medications: p.medications || '',
    dietaryRestrictions: p.dietary_restrictions || '',
    temperament: p.temperament || '',
    socialPreference: p.social_preference || '',
    image: p.photo_url || cachedImages.get(String(p.pet_id)) || '',
    qrCode: p.qr_code_url || '',
    color: '#0b3c3f',
  }))
}
