/** @jest-environment node */

const handler = require('../../api/[...path].js').default;

describe('Vercel API proxy', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('forwards same-origin requests without browser origin headers', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue(new Response('{"success":true}', { status: 200 }));
    const request = new Request('https://preview.example/api/auth/login?source=test', {
      method: 'POST',
      headers: {
        authorization: 'Bearer test-token',
        'content-type': 'application/json',
        origin: 'https://preview.example',
        referer: 'https://preview.example/login',
      },
      body: '{"email":"test@example.com"}',
    });

    const response = await handler(request);
    const [target, options] = global.fetch.mock.calls[0];

    expect(target.href).toBe('https://api.pawsitivemakaticity.com/api/auth/login?source=test');
    expect(options.headers.get('origin')).toBeNull();
    expect(options.headers.get('referer')).toBeNull();
    expect(options.headers.get('authorization')).toBe('Bearer test-token');
    expect(options.body).toBe(request.body);
    expect(response.status).toBe(200);
  });

  test('rejects cross-origin requests before forwarding', async () => {
    const fetch = jest.spyOn(global, 'fetch');
    const request = new Request('https://preview.example/api/auth/login', {
      method: 'POST',
      headers: { origin: 'https://untrusted.example' },
      body: '{}',
    });

    const response = await handler(request);

    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });
});
