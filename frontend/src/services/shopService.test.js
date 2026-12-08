// GAP FIX: Shop wishlist used to be local-only (a Set in App.jsx, never
// synced to the backend) -- these three functions are the real wiring to
// GET/POST/DELETE shop/wishlist. Locks in the request shape each one sends,
// same convention as apiClient.test.js's own fetch-mocking approach.
describe('shopService wishlist functions', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, data: [] }),
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test('getWishlist sends an authenticated GET to shop/wishlist', async () => {
    const { getWishlist } = require('./shopService');
    await getWishlist({ token: 'tok-1' });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/shop\/wishlist$/);
    expect(options.method).toBe('GET');
    expect(options.headers.Authorization).toBe('Bearer tok-1');
  });

  test('addToWishlist POSTs the real item_id', async () => {
    const { addToWishlist } = require('./shopService');
    await addToWishlist({ token: 'tok-1', item_id: 'item-abc' });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/shop\/wishlist$/);
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toEqual({ item_id: 'item-abc' });
  });

  test('removeFromWishlist DELETEs by item_id in the path', async () => {
    const { removeFromWishlist } = require('./shopService');
    await removeFromWishlist({ token: 'tok-1', item_id: 'item-abc' });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/shop\/wishlist\/item-abc$/);
    expect(options.method).toBe('DELETE');
  });
});
