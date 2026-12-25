const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, headers, signal, ...rest } = options;

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    signal,
    ...rest,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => '');

  if (!response.ok) {
    const error = new Error(
      (data && typeof data === 'object' && data.message) ||
        (typeof data === 'string' && data) ||
        'Something went wrong. Please try again.'
    );
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export default apiRequest;
