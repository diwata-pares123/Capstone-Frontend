const API_ORIGIN = 'https://api.pawsitivemakaticity.com';

export const config = { runtime: 'edge' };

export default async function handler(request) {
  const incomingUrl = new URL(request.url);
  const requestOrigin = request.headers.get('origin');

  if (requestOrigin && requestOrigin !== incomingUrl.origin) {
    return new Response('Forbidden', { status: 403 });
  }

  const path = incomingUrl.searchParams.get('__proxy_path');
  if (!path || path.startsWith('/') || path.split('/').some((part) => !part || part === '.' || part === '..')) {
    return new Response('Invalid API path', { status: 400 });
  }

  const upstreamUrl = new URL(`/api/${path}`, API_ORIGIN);
  if (!upstreamUrl.pathname.startsWith('/api/')) {
    return new Response('Invalid API path', { status: 400 });
  }
  const query = new URLSearchParams(incomingUrl.searchParams);
  query.delete('__proxy_path');
  upstreamUrl.search = query.toString();

  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('origin');
  headers.delete('referer');
  headers.delete('content-length');

  return fetch(upstreamUrl, {
    method: request.method,
    headers,
    ...(request.method !== 'GET' && request.method !== 'HEAD' && { body: request.body }),
  });
}
