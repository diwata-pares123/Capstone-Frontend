import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import FrontdeskOrdersPage from './FrontdeskOrdersPage.jsx'

const makeOrders = () => Array.from({ length: 20 }, (_, index) => ({
  id: `order-${index}`,
  date: '2026-12-01',
  customer: `Customer ${index}`,
  customerEmail: `customer${index}@example.com`,
  items: [],
  deliveryMethod: 'pickup',
  total: 10,
  status: index < 11 ? 'pending' : 'completed',
  deliveryNotes: index < 11 ? `tracking needle-${index}` : '',
}))

describe('FrontdeskOrdersPage', () => {
  it('searches delivery notes and resets pagination to the first matching page', () => {
    render(<FrontdeskOrdersPage orders={makeOrders()} token="test-token" />)

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(screen.getByText('2 of 2')).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search customer or delivery note'), {
      target: { value: 'needle' },
    })

    expect(screen.getByText('1 of 2')).toBeInTheDocument()
    expect(screen.getByText('Customer 0')).toBeInTheDocument()
    expect(screen.queryByText('Customer 10')).not.toBeInTheDocument()
  })

  it('filters by status and resets pagination to the first filtered page', () => {
    const { container } = render(<FrontdeskOrdersPage orders={makeOrders()} token="test-token" />)

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    const statusFilter = container.querySelector('.fo-toolbar .custom-select__trigger')
    fireEvent.click(statusFilter)
    fireEvent.click(screen.getByRole('option', { name: 'Pending' }))

    expect(screen.getByText('1 of 2')).toBeInTheDocument()
    expect(screen.getByText('Customer 0')).toBeInTheDocument()
    expect(screen.queryByText('Customer 11')).not.toBeInTheDocument()
  })
})
