describe('apiClient API base URL', () => {
  const originalEnvironment = {
    MODE: process.env.MODE,
    VITE_API_BASE_URL: process.env.VITE_API_BASE_URL,
    VITE_API_URL: process.env.VITE_API_URL,
  };
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
  });

  afterEach(() => {
    Object.entries(originalEnvironment).forEach(([key, value]) => {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
    global.fetch = originalFetch;
  });

  test('uses the Vercel same-origin API rewrite in production', async () => {
    process.env.MODE = 'production';
    process.env.VITE_API_BASE_URL = 'https://api.pawsitivemakaticity.com/api';

    const { apiClient } = require('./apiClient');
    await apiClient('auth/login', { method: 'POST', body: { email: 'test@example.com' } });

    expect(global.fetch).toHaveBeenCalledWith('/api/auth/login', expect.any(Object));
  });

  test('uses the configured local API base outside production', async () => {
    process.env.MODE = 'development';
    process.env.VITE_API_BASE_URL = 'http://localhost:3000/api';

    const { apiClient } = require('./apiClient');
    await apiClient('auth/login', { method: 'POST', body: { email: 'test@example.com' } });

    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3000/api/auth/login', expect.any(Object));
  });
});
