/**
 * SafeSpace Frontend API Client
 *
 * Communicates with the Express backend via /api (proxied in dev by Vite).
 * Uses HTTP-only session cookies via credentials: 'include' and never stores DB secrets.
 */

export class ApiError extends Error {
  constructor(message, status = 500, details = undefined) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function apiRequest(path, options = {}) {
  const { body, headers = {}, ...rest } = options;

  const response = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    ...(body !== undefined ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}),
    ...rest,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    throw new ApiError(
      data?.error || `Request failed with status ${response.status}`,
      response.status,
      data?.details
    );
  }

  return data;
}

export function checkBackendHealth() {
  return apiRequest('/health', { method: 'GET' });
}
