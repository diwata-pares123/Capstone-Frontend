import { useState } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import SidebarLayout, { dashboardTabStorageKey } from './SidebarLayout.jsx'

const DashboardHarness = () => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const navItems = ['Dashboard', 'Inventory'].map((label) => ({
    label,
    onClick: () => setActiveTab(label),
  }))

  return (
    <SidebarLayout
      title={activeTab}
      userName="Test Manager"
      role="manager"
      activeNav={activeTab}
      navItems={navItems}
    >
      <p>{activeTab} page</p>
    </SidebarLayout>
  )
}

describe('SidebarLayout selected page persistence', () => {
  beforeEach(() => {
    localStorage.clear()
    Element.prototype.scrollIntoView = jest.fn()
  })

  it('restores the last selected page on refresh and persists later selections', async () => {
    localStorage.setItem(dashboardTabStorageKey('manager', 'Test Manager'), 'Inventory')
    render(<DashboardHarness />)

    expect(await screen.findByText('Inventory page')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }))
    await waitFor(() => {
      expect(localStorage.getItem(dashboardTabStorageKey('manager', 'Test Manager'))).toBe('Dashboard')
    })
  })
})
