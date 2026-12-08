// GAP FIX: GroomingNotesPanel.jsx's groomer recommendations used to live
// entirely in groomingStore.js (localStorage) -- these lock in the real
// backend request shapes behind them.
describe('petCareService grooming recommendations', () => {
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

  test('addGroomingRecommendation POSTs to pet-care/:pet_id/grooming-recommendations', async () => {
    const { addGroomingRecommendation } = require('./petCareService');
    await addGroomingRecommendation({ token: 'tok-1', pet_id: 'pet-1', text: 'Trim every 4 weeks.', next_visit: '2027-01-15' });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/pet-care\/pet-1\/grooming-recommendations$/);
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toEqual({ text: 'Trim every 4 weeks.', next_visit: '2027-01-15' });
  });

  test('listGroomingRecommendations GETs pet-care/:pet_id/grooming-recommendations', async () => {
    const { listGroomingRecommendations } = require('./petCareService');
    await listGroomingRecommendations({ token: 'tok-1', pet_id: 'pet-1' });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/pet-care\/pet-1\/grooming-recommendations$/);
    expect(options.method).toBe('GET');
  });
});
