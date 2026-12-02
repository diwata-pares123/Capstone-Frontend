const API_ORIGIN = 'https://api.pawsitivemakaticity.com';

export const config = { runtime: 'edge' };

export default async function handler(request) {
  const incomingUrl = new URL(request.url);
  const requestOrigin = request.headers.get('origin');

  if (requestOrigin && requestOrigin !== incomingUrl.origin) {
    return new Response('Forbidden', { status: 403 });
  }

  const upstreamUrl = new URL(`${incomingUrl.pathname}${incomingUrl.search}`, API_ORIGIN);
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('origin');
  headers.delete('referer');

  return fetch(upstreamUrl, {
    method: request.method,
    headers,
    ...(request.method !== 'GET' && request.method !== 'HEAD' && { body: request.body }),
  });
}
