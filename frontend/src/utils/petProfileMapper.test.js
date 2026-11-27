import { mapOwnerApiPets } from './petProfileMapper.js'

describe('mapOwnerApiPets', () => {
  it('prefers API photos and restores cached photos by pet ID', () => {
    const pets = mapOwnerApiPets(
      [
        { pet_id: 'pet-1', name: 'Milo', photo_url: 'https://example.com/milo.jpg' },
        { pet_id: 'pet-2', name: 'Luna' },
        { pet_id: 'pet-3', name: 'Max' },
      ],
      [
        { id: 'pet-1', image: 'data:image/jpeg;base64,old-milo' },
        { id: 'pet-2', image: 'data:image/jpeg;base64,luna' },
      ],
    )

    expect(pets.map(({ image }) => image)).toEqual([
      'https://example.com/milo.jpg',
      'data:image/jpeg;base64,luna',
      '',
    ])
  })
})
