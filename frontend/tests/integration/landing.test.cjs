const { getLandingHighlights } = require('../../src/services/landingService.js');

describe('landingService (Phase 2 -- real backend)', () => {
  it('returns the public landing-page highlights with no auth needed', async () => {
    const res = await getLandingHighlights();
    expect(res.success).toBe(true);
  });
});
