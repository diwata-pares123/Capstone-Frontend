// GAP FIX: ServiceBookingPage.jsx's style-reference photo/notes used to go
// straight to localStorage (groomingStore.js) -- this locks in the real
// backend request shape behind it.
describe('bookingService.submitStyleReference', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, statusCode: 201, style_reference: {} }),
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test('POSTs booking/style-reference with notes + photo', async () => {
    const { submitStyleReference } = require('./bookingService');
    await submitStyleReference({
      token: 'tok-1',
      booking_id: 'b-1',
      pet_id: 'p-1',
      notes: 'Keep the ears long.',
      image_base64: 'data:image/png;base64,abc123',
      mime_type: 'image/png',
    });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/booking\/style-reference$/);
    expect(options.method).toBe('POST');
    expect(options.headers.Authorization).toBe('Bearer tok-1');
    expect(JSON.parse(options.body)).toEqual({
      booking_id: 'b-1',
      pet_id: 'p-1',
      notes: 'Keep the ears long.',
      image_base64: 'data:image/png;base64,abc123',
      mime_type: 'image/png',
    });
  });

  test('allows notes-only (no photo)', async () => {
    const { submitStyleReference } = require('./bookingService');
    await submitStyleReference({ token: 'tok-1', booking_id: 'b-1', pet_id: 'p-1', notes: 'Notes only.' });

    const [, options] = global.fetch.mock.calls[0];
    const body = JSON.parse(options.body);
    expect(body.notes).toBe('Notes only.');
    expect(body.image_base64).toBeUndefined();
  });
});
