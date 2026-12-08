import React from 'react'
import { render, screen } from '@testing-library/react'
import SettingsPage from './SettingsPage.jsx'
import { getMarketingPreference } from '../services/authService.js'

// GAP FIX: memberSince used to be hardcoded ('21 June 2026') regardless of
// the real account -- now comes from the real created_at returned by
// POST /auth/login, formatted by App.jsx's formatMemberSince and passed in
// as a prop.
jest.mock('../services/authService.js')

beforeEach(() => {
  jest.clearAllMocks()
  getMarketingPreference.mockResolvedValue({ success: true, marketing_opt_in: true })
})

describe('SettingsPage memberSince', () => {
  it('renders the real memberSince prop when provided', async () => {
    render(<SettingsPage token="t" userName="Jane" userEmail="jane@example.com" memberSince="8 December 2026" onUpdateProfile={jest.fn()} onLogout={jest.fn()} onBack={jest.fn()} />)
    expect(await screen.findByText('8 December 2026')).toBeInTheDocument()
  })

  it('falls back to the default placeholder when no memberSince is passed', async () => {
    render(<SettingsPage token="t" userName="Jane" userEmail="jane@example.com" onUpdateProfile={jest.fn()} onLogout={jest.fn()} onBack={jest.fn()} />)
    expect(await screen.findByText('1 January 2026')).toBeInTheDocument()
  })
})
