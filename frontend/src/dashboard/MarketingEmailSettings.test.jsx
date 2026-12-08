import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MarketingEmailSettings from './MarketingEmailSettings.jsx'
import * as authService from '../services/authService.js'

// GAP FIX: canSendMarketingEmail/sendMarketingEmail existed backend-side
// with no UI calling them -- this is that composer.
jest.mock('../services/authService.js')

describe('MarketingEmailSettings', () => {
  const onSaved = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    window.confirm = jest.fn(() => true)
    // Exact pluralization backend's sendMarketingEmail actually produces
    // (`recipient${list.length === 1 ? '' : 's'}`) -- "recipients", not
    // "recipient(s)".
    authService.sendMarketingEmail.mockResolvedValue({
      success: true,
      message: 'Queued for 275 recipients.',
      recipient_count: 275,
    })
  })

  test('Send Preview is disabled until subject, body, and a test address are all filled', async () => {
    render(<MarketingEmailSettings token="tok-1" onSaved={onSaved} />)
    expect(screen.getByRole('button', { name: /Send Preview/i })).toBeDisabled()

    const user = userEvent.setup()
    await user.type(screen.getByPlaceholderText(/Pawsitive December/i), 'Sale')
    await user.type(
      screen.getByPlaceholderText(/Book a full groom/i),
      '<p>Sale</p>',
    )
    expect(screen.getByRole('button', { name: /Send Preview/i })).toBeDisabled()

    await user.type(
      screen.getByPlaceholderText('you@example.com'),
      'owner@example.com',
    )
    expect(screen.getByRole('button', { name: /Send Preview/i })).toBeEnabled()
  })

  test("Send Preview calls the backend with test_email, surfaces the backend's own message, and does not clear the draft", async () => {
    // Exact response shape live-verified against the real backend for the
    // test_email branch (auth.service.ts's sendMarketingEmail) -- the
    // component must show what the backend actually said, not a
    // locally-invented string that happens to look similar.
    authService.sendMarketingEmail.mockResolvedValue({
      success: true,
      message: 'Preview sent to owner@example.com.',
      recipient_count: 1,
    })
    const user = userEvent.setup()
    render(<MarketingEmailSettings token="tok-1" onSaved={onSaved} />)

    await user.type(screen.getByPlaceholderText(/Pawsitive December/i), 'Sale')
    await user.type(
      screen.getByPlaceholderText(/Book a full groom/i),
      '<p>Sale</p>',
    )
    await user.type(
      screen.getByPlaceholderText('you@example.com'),
      'owner@example.com',
    )
    await user.click(screen.getByRole('button', { name: /Send Preview/i }))

    await waitFor(() =>
      expect(authService.sendMarketingEmail).toHaveBeenCalledWith({
        token: 'tok-1',
        subject: 'Sale',
        html: '<p>Sale</p>',
        test_email: 'owner@example.com',
      }),
    )
    expect(onSaved).toHaveBeenCalledWith('Preview sent to owner@example.com.')
    expect(screen.getByPlaceholderText(/Pawsitive December/i)).toHaveValue(
      'Sale',
    )
  })

  test('Send Preview surfaces a failed-but-resolved backend response (e.g. Resend rejection) as an error, not a success toast', async () => {
    // auth.service.ts's sendOneMarketingEmail returns {success:false,...}
    // on a Resend-side rejection -- it does not throw. A component that
    // only checked apiClient's own thrown-error path would wrongly show
    // the preview as sent.
    authService.sendMarketingEmail.mockResolvedValue({
      success: false,
      message: 'Preview to owner@example.com failed: invalid recipient.',
      recipient_count: 0,
    })
    const user = userEvent.setup()
    render(<MarketingEmailSettings token="tok-1" onSaved={onSaved} />)

    await user.type(screen.getByPlaceholderText(/Pawsitive December/i), 'Sale')
    await user.type(
      screen.getByPlaceholderText(/Book a full groom/i),
      '<p>Sale</p>',
    )
    await user.type(
      screen.getByPlaceholderText('you@example.com'),
      'owner@example.com',
    )
    await user.click(screen.getByRole('button', { name: /Send Preview/i }))

    expect(
      await screen.findByText(
        'Preview to owner@example.com failed: invalid recipient.',
      ),
    ).toBeInTheDocument()
    expect(onSaved).not.toHaveBeenCalled()
  })

  test('Send to All Pet Owners asks for confirmation and omits test_email', async () => {
    const user = userEvent.setup()
    render(<MarketingEmailSettings token="tok-1" onSaved={onSaved} />)

    await user.type(screen.getByPlaceholderText(/Pawsitive December/i), 'Sale')
    await user.type(
      screen.getByPlaceholderText(/Book a full groom/i),
      '<p>Sale</p>',
    )
    await user.click(
      screen.getByRole('button', { name: /Send to All Pet Owners/i }),
    )

    expect(window.confirm).toHaveBeenCalled()
    await waitFor(() =>
      expect(authService.sendMarketingEmail).toHaveBeenCalledWith({
        token: 'tok-1',
        subject: 'Sale',
        html: '<p>Sale</p>',
      }),
    )
    expect(onSaved).toHaveBeenCalledWith('Queued for 275 recipients.')
    expect(screen.getByPlaceholderText(/Pawsitive December/i)).toHaveValue('')
  })

  test('Send to All Pet Owners does nothing when the confirmation is declined', async () => {
    window.confirm = jest.fn(() => false)
    const user = userEvent.setup()
    render(<MarketingEmailSettings token="tok-1" onSaved={onSaved} />)

    await user.type(screen.getByPlaceholderText(/Pawsitive December/i), 'Sale')
    await user.type(
      screen.getByPlaceholderText(/Book a full groom/i),
      '<p>Sale</p>',
    )
    await user.click(
      screen.getByRole('button', { name: /Send to All Pet Owners/i }),
    )

    expect(authService.sendMarketingEmail).not.toHaveBeenCalled()
  })
})
