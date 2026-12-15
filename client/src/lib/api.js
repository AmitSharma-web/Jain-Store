const BASE = import.meta.env.VITE_API_URL || '/api';
export const TOKEN_KEY = 'mb_admin_token';

export async function api(path, { method = 'GET', body, auth = false, form = false } = {}) {
  const headers = {};
  if (body && !form) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: form ? body : body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Could not reach the store. Please check your connection.');
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    if (response.status === 401 && auth) {
      window.dispatchEvent(new Event('mb:unauthorized'));
    }
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

export const uploadImage = async (file) => {
  const form = new FormData();
  form.append('image', file);
  return api('/upload', { method: 'POST', body: form, form: true, auth: true });
};
