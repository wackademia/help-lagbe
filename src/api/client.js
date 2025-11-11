const BASE_URL = 'http://localhost:4000';

async function api(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    const message = data?.error || data?.message || `Request failed (${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}

export const client = {
  getCategories: () => api('/api/categories'),
  getServices: (category) => api(`/api/services${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  postTask: (payload) => api('/api/tasks', { method: 'POST', body: JSON.stringify(payload) }),
};

