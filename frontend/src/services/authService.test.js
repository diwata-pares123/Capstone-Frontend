// GAP FIX: Settings' name/phone edits used to flip local React state only
// -- this is the real backend call behind it. Locks in the request shape.
describe('authService.updateProfile', () => {
  const originalFetch = global.fetch

  beforeEach(() => {
    jest.resetModules()
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        data: { user_id: 'u1', name: 'Jane', phone: '0917' },
      }),
    })
  })

  afterEach(() => {
    global.fetch = originalFetch
  })

  test('PATCHes auth/me with only the provided fields', async () => {
    const { updateProfile } = require('./authService')
    await updateProfile({ token: 'tok-1', name: 'Jane Dela Cruz' })

    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toMatch(/\/auth\/me$/)
    expect(options.method).toBe('PATCH')
    expect(JSON.parse(options.body)).toEqual({ name: 'Jane Dela Cruz' })
    expect(options.headers.Authorization).toBe('Bearer tok-1')
  })

  test('includes phone when provided, omits name when not', async () => {
    const { updateProfile } = require('./authService')
    await updateProfile({ token: 'tok-1', phone: '09171234567' })

    const [, options] = global.fetch.mock.calls[0]
    expect(JSON.parse(options.body)).toEqual({ phone: '09171234567' })
  })
})

// GAP FIX: canSendMarketingEmail/sendMarketingEmail existed backend-side
// with no UI calling them. Locks in the request shape, including that
// test_email is omitted (not sent as undefined) on the real fan-out call.
describe('authService.sendMarketingEmail', () => {
  const originalFetch = global.fetch

  beforeEach(() => {
    jest.resetModules()
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        message: 'Queued for 275 recipients.',
        recipient_count: 275,
      }),
    })
  })

  afterEach(() => {
    global.fetch = originalFetch
  })

  test('POSTs auth/marketing/send with subject/html and the bearer token', async () => {
    const { sendMarketingEmail } = require('./authService')
    await sendMarketingEmail({
      token: 'tok-1',
      subject: 'Sale',
      html: '<p>Sale</p>',
    })

    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toMatch(/\/auth\/marketing\/send$/)
    expect(options.method).toBe('POST')
    expect(JSON.parse(options.body)).toEqual({
      subject: 'Sale',
      html: '<p>Sale</p>',
    })
    expect(options.headers.Authorization).toBe('Bearer tok-1')
  })

  test('includes test_email only when provided', async () => {
    const { sendMarketingEmail } = require('./authService')
    await sendMarketingEmail({
      token: 'tok-1',
      subject: 'Sale',
      html: '<p>Sale</p>',
      test_email: 'owner@example.com',
    })

    const [, options] = global.fetch.mock.calls[0]
    expect(JSON.parse(options.body)).toEqual({
      subject: 'Sale',
      html: '<p>Sale</p>',
      test_email: 'owner@example.com',
    })
  })
})
