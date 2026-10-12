export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050/api';

let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

export async function apiRequest(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  let res;
  try {
    res = await fetch(API_BASE_URL + path, {
      ...options,
      headers: {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        ...options.headers,
      },
    });
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    // fetch only rejects when the server can't be reached at all (offline, DNS, CORS, server down).
    const error = new Error("We couldn't reach our servers. Check your connection and try again.");
    error.status = 0;
    error.network = true;
    throw error;
  }

  const isJson = res.headers.get('content-type')?.includes('application/json');
  let body = null;
  if (isJson) {
    try {
      body = await res.json();
    } catch {
      body = null;
    }
  }

  if (!res.ok) {
    const message = body?.message || `Request failed (${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    error.details = body?.details;
    throw error;
  }

  return body;
}

export const api = {
  get: (path) => apiRequest(path).then((r) => r?.data),
  post: (path, data) => apiRequest(path, { method: 'POST', body: data instanceof FormData ? data : JSON.stringify(data) }).then((r) => r?.data),
  put: (path, data) => apiRequest(path, { method: 'PUT', body: JSON.stringify(data) }).then((r) => r?.data),
  patch: (path, data) => apiRequest(path, { method: 'PATCH', body: JSON.stringify(data) }).then((r) => r?.data),
  del: (path) => apiRequest(path, { method: 'DELETE' }).then((r) => r?.data),
};
