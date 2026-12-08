// GAP FIX: barcode edits on an existing item never actually saved to the
// server -- there was no FE wrapper for PATCH /inventory/:item_id at all.
// Locks in the request shape updateProduct sends.
describe('inventoryService.updateProduct', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, data: {} }),
    });
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test('PATCHes inventory/:item_id with confirm_password and the changed fields', async () => {
    const { updateProduct } = require('./inventoryService');
    await updateProduct({ token: 'tok-1', item_id: 'item-abc', confirm_password: 'pw', barcode: '123456789012' });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/inventory\/item-abc$/);
    expect(options.method).toBe('PATCH');
    expect(JSON.parse(options.body)).toEqual({ confirm_password: 'pw', barcode: '123456789012' });
    expect(options.headers.Authorization).toBe('Bearer tok-1');
  });
});
