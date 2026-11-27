import { fireEvent, render, screen } from '@testing-library/react'
import NotificationBell from './NotificationBell.jsx'

describe('NotificationBell responsive panel', () => {
  it('keeps the panel within a narrow viewport', () => {
    Object.defineProperty(document.documentElement, 'clientWidth', {
      configurable: true,
      value: 320,
    })

    const { container } = render(<NotificationBell audiences={['manager']} />)
    const button = screen.getByRole('button', { name: 'Notifications' })
    jest.spyOn(button, 'getBoundingClientRect').mockReturnValue({
      right: 300,
      bottom: 80,
    })

    fireEvent.click(button)

    const panel = container.querySelector('.notif-bell__panel')
    const left = Number.parseFloat(panel.style.left)
    const width = Number.parseFloat(panel.style.width)

    expect(panel.style.position).toBe('fixed')
    expect(left).toBeGreaterThanOrEqual(0)
    expect(left + width).toBeLessThanOrEqual(320)
  })
})
