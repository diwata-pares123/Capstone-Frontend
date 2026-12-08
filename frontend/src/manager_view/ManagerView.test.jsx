import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import ManagerView from './ManagerView.jsx'
import { listInquiries } from '../services/inquiryService.js'

// GAP FIX: the "Client Inquiries" sidebar badge used to read the
// local-only inquiryStore, which could disagree with the real,
// backend-fed count the tab itself shows (FrontdeskInquiriesPage). This
// locks in that the badge now comes from listInquiries({status:
// 'unanswered'}) instead.
jest.mock('../services/inquiryService.js')
jest.mock('../services/bookingService.js')
jest.mock('../services/shopService.js')
jest.mock('../services/dashboardService.js')
jest.mock('../services/qrTrackingService.js')
jest.mock('../services/accountsService.js')
jest.mock('../services/staffService.js')
jest.mock('../services/cashTallyService.js')
jest.mock('../services/petCareService.js')
jest.mock('../services/inventoryService.js')

const emptyList = { success: true, data: [] }

beforeAll(() => {
  // jsdom doesn't implement scrollIntoView -- SidebarLayout calls it to
  // bring the active tab into view on mount.
  Element.prototype.scrollIntoView = jest.fn()
})

beforeEach(() => {
  jest.clearAllMocks()
  listInquiries.mockResolvedValue({
    success: true,
    data: [{ inquiry_id: '1' }, { inquiry_id: '2' }],
  })
  require('../services/bookingService.js').listBookings.mockResolvedValue(emptyList)
  require('../services/bookingService.js').listAllBookings.mockResolvedValue(emptyList)
  require('../services/bookingService.js').listWaivers.mockResolvedValue(emptyList)
  require('../services/shopService.js').listAllOrders.mockResolvedValue(emptyList)
  require('../services/dashboardService.js').getExecutiveStats.mockResolvedValue({ success: true, overview: {}, monthly_revenue_trend: [], revenue_breakdown: [], top_products: [] })
  require('../services/qrTrackingService.js').listAllPets.mockResolvedValue(emptyList)
  require('../services/accountsService.js').listAccounts.mockResolvedValue(emptyList)
  require('../services/staffService.js').getAttendanceBulk.mockResolvedValue({ success: true, data: {} })
  require('../services/cashTallyService.js').listCashTallies.mockResolvedValue(emptyList)
  require('../services/petCareService.js').listFoodAlerts.mockResolvedValue(emptyList)
  require('../services/inventoryService.js').getCatalog.mockResolvedValue(emptyList)
})

describe('ManagerView — Client Inquiries badge', () => {
  it('shows the real unanswered count from listInquiries, not a local store', async () => {
    render(
      <ManagerView
        token="t"
        userName="Manager Joy"
        userEmail="manager@example.com"
        role="manager"
        onLogout={jest.fn()}
        inventory={[]}
        onAddInventoryItem={jest.fn()}
        onAdjustInventoryStock={jest.fn()}
        onUpdateInventoryItem={jest.fn()}
        onUpdateProfile={jest.fn()}
      />,
    )

    await waitFor(() => expect(listInquiries).toHaveBeenCalledWith({ token: 't', status: 'unanswered' }))

    const inquiriesLabel = await screen.findByText('Client Inquiries')
    const navButton = inquiriesLabel.closest('button')
    await waitFor(() => expect(navButton.querySelector('.sidebar-nav__badge')).toHaveTextContent('2'))
  })
})
