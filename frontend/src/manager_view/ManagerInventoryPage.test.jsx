import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import ManagerInventoryPage from './ManagerInventoryPage.jsx'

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
