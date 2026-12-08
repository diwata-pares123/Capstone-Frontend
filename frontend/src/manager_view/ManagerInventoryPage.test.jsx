import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import ManagerInventoryPage from './ManagerInventoryPage.jsx'
import { updateProduct } from '../services/inventoryService.js'

describe('ManagerInventoryPage barcode generation', () => {
  it('generates and previews a UPC-A barcode in the add form', () => {
    const { container } = render(
      <ManagerInventoryPage
        token={null}
        userEmail="manager@example.com"
        inventory={[]}
        onAddItem={jest.fn()}
        onAdjustStock={jest.fn()}
        onUpdateItem={jest.fn()}
        onRefresh={jest.fn()}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: /add supply/i }))
    const barcodeInput = screen.getByLabelText(/barcode id/i)
    fireEvent.click(screen.getByRole('button', { name: 'Generate' }))

    expect(barcodeInput.value).toMatch(/^2\d{11}$/)
    expect(container.querySelector('.inventory-barcode-preview__svg svg')).toBeInTheDocument()
  })
})

// GAP FIX: editing a barcode on a real (token-backed) session used to be
// blocked outright ("Barcode changes can't be saved to the server yet.") --
// now goes through the real PATCH /inventory/:item_id via updateProduct.
jest.mock('../services/inventoryService.js', () => ({
  ...jest.requireActual('../services/inventoryService.js'),
  updateProduct: jest.fn(),
}))

describe('ManagerInventoryPage barcode editing (real session)', () => {
  const item = {
    id: 'item-1',
    name: 'Test Shampoo',
    barcode: '111111111111',
    category: 'consumables',
    stock: 5,
    unit: 'bottle',
    is_active: true,
  }

  beforeEach(() => {
    jest.clearAllMocks()
    updateProduct.mockResolvedValue({ success: true, data: {} })
  })

  it('saves a regenerated barcode via the real endpoint after password confirm', async () => {
    const onRefresh = jest.fn()
    render(
      <ManagerInventoryPage
        token="t"
        userEmail="manager@example.com"
        inventory={[item]}
        onAddItem={jest.fn()}
        onAdjustStock={jest.fn()}
        onUpdateItem={jest.fn()}
        onRefresh={onRefresh}
      />,
    )

    fireEvent.click(screen.getByTitle('Edit supply'))
    fireEvent.click(screen.getByRole('button', { name: 'Regenerate' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    const passwordInput = await screen.findByLabelText('Account password')
    fireEvent.change(passwordInput, { target: { value: 'MyAccountPassword123!' } })
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(updateProduct).toHaveBeenCalledWith(
      expect.objectContaining({ token: 't', confirm_password: 'MyAccountPassword123!', item_id: 'item-1' }),
    ))
    await waitFor(() => expect(onRefresh).toHaveBeenCalled())
  })
})
