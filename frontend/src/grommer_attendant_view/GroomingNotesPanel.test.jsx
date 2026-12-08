import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import GroomingNotesPanel from './GroomingNotesPanel.jsx'
import * as petCareService from '../services/petCareService.js'

// GAP FIX: recommendations + the style reference used to always come from
// groomingStore.js (localStorage) -- a real session (token present) now
// reads/writes the real backend instead. This locks in that branch.
jest.mock('../services/petCareService.js')

describe('GroomingNotesPanel (real session)', () => {
  const pet = { id: 'pet-1', name: 'Rocky', allergies: 'None' }
  const booking = {
    id: 'booking-1',
    pet: 'Rocky',
    date: '2027-01-10',
    styleReferenceNotes: 'Keep the ears long.',
    styleReferenceImageUrl: 'https://example.com/signed.jpg',
  }

  beforeEach(() => {
    jest.clearAllMocks()
    petCareService.listGroomingRecommendations.mockResolvedValue({
      success: true,
      data: [
        { recommendation_id: 'r1', text: 'Existing note', next_visit: '2 weeks', groomer_name: 'Pat Groomer', created_at: '2026-12-01T00:00:00Z' },
      ],
    })
    petCareService.addGroomingRecommendation.mockResolvedValue({
      success: true,
      data: { recommendation_id: 'r2', text: 'New note', groomer_name: 'Pat Groomer' },
    })
  })

  test('shows the server-enriched style reference, not the local store', async () => {
    render(<GroomingNotesPanel pet={pet} booking={booking} userName="Pat Groomer" role="groomer" token="tok-1" />)
    expect(await screen.findByText('Keep the ears long.')).toBeInTheDocument()
  })

  test('loads recommendations from the backend for the given pet_id', async () => {
    render(<GroomingNotesPanel pet={pet} booking={booking} userName="Pat Groomer" role="groomer" token="tok-1" />)
    await waitFor(() => expect(petCareService.listGroomingRecommendations).toHaveBeenCalledWith({ token: 'tok-1', pet_id: 'pet-1' }))
    expect(await screen.findByText('Existing note')).toBeInTheDocument()
  })

  test('adding a recommendation calls the backend and refreshes the list', async () => {
    const user = userEvent.setup()
    render(<GroomingNotesPanel pet={pet} booking={booking} userName="Pat Groomer" role="groomer" token="tok-1" />)
    await screen.findByText('Existing note')

    await user.type(screen.getByPlaceholderText(/Skin looks dry/i), 'New note')
    await user.click(screen.getByRole('button', { name: /Add Recommendation/i }))

    await waitFor(() => expect(petCareService.addGroomingRecommendation).toHaveBeenCalledWith({
      token: 'tok-1', pet_id: 'pet-1', text: 'New note', next_visit: undefined,
    }))
    expect(petCareService.listGroomingRecommendations).toHaveBeenCalledTimes(2)
  })
})
