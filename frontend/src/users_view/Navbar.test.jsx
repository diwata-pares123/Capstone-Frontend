import { act, fireEvent, render } from '@testing-library/react'
import Navbar from './Navbar.jsx'

describe('Navbar responsive navigation', () => {
  let compactQuery

  beforeEach(() => {
    compactQuery = {
      matches: true,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }
    window.matchMedia = jest.fn(() => compactQuery)
  })

  it('opens the compact menu, expands a submenu, navigates, and closes', () => {
    const onServiceClick = jest.fn()

    const { container } = render(
      <Navbar
        brandText="Pawsitive"
        onBrandClick={jest.fn()}
        links={[
          { label: 'Home', onClick: jest.fn() },
          { label: 'Services', onClick: jest.fn(), dropdown: [{ label: 'Grooming', onClick: onServiceClick }] },
        ]}
      />
    )

    fireEvent.click(container.querySelector('.navbar__menu-btn'))
    expect(container.querySelector('.navbar__menu-btn')).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(container.querySelector('.navbar__dropdown-toggle'))
    expect(container.querySelector('.navbar__dropdown-toggle')).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(container.querySelector('.navbar__dropdown-item'))
    expect(onServiceClick).toHaveBeenCalledTimes(1)
    expect(container.querySelector('.navbar__menu-btn')).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the compact menu with Escape and when resizing to desktop', () => {
    const { container } = render(<Navbar brandText="Pawsitive" onBrandClick={jest.fn()} links={[]} />)

    fireEvent.click(container.querySelector('.navbar__menu-btn'))
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(container.querySelector('.navbar__menu-btn')).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(container.querySelector('.navbar__menu-btn'))
    compactQuery.matches = false
    const onChange = compactQuery.addEventListener.mock.calls[0][1]
    act(() => onChange())
    expect(container.querySelector('.navbar__menu-btn')).toHaveAttribute('aria-expanded', 'false')
  })
})
