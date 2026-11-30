import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import ScheduleView from './ScheduleView.jsx'

jest.mock('../hooks/useStaffBookings.js', () => ({
  useStaffDemoBookings: () => [],
  demoStaffName: () => 'Pet Attendant',
  bookingsForRole: (bookings, isGroomer) => (isGroomer ? bookings : bookings.filter((booking) => booking.type !== 'grooming')),
}))

jest.mock('../data/petData.js', () => ({ demoPets: [] }))
jest.mock('../services/facilityService.js', () => ({
  getBelongings: jest.fn().mockResolvedValue({ success: true, data: null }),
  listCareTasks: jest.fn().mockResolvedValue({ success: true, data: [] }),
  listCareCompletions: jest.fn().mockResolvedValue({ success: true, data: [] }),
  setCareCompletion: jest.fn(),
  listRoutineCompletions: jest.fn().mockResolvedValue({ success: true, data: [] }),
  setRoutineCompletion: jest.fn(),
}))
jest.mock('../services/bookingService.js', () => ({ listAllBookings: jest.fn() }))
jest.mock('../components/PawBotWidget.jsx', () => ({ PAWBOT_DATA_CHANGED_EVENT: 'pawbot-data-changed' }))

const today = new Date()
const isoToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

describe('ScheduleView', () => {
  it('opens the daily routine from the shared staff booking list', async () => {
    render(
      <ScheduleView
        isGroomer={false}
        userName="QA Attendant"
        token="qa-token"
        bookings={[{
          id: 'b904a9a8-4865-4e70-9db0-62b25a24577a',
          date: isoToday,
          time: '10:00 AM',
          type: 'daycare',
          service: 'Pet Daycare',
          pet: 'QA Pup',
          customer: 'QA Owner',
          status: 'Upcoming',
          addOns: [],
        }]}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /QA Pup/ }))

    await waitFor(() => expect(screen.getByRole('heading', { name: 'Daily routine' })).toBeInTheDocument())
    expect(screen.getByText('Arrival & check-in')).toBeInTheDocument()
  })
})
