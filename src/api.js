// Backend API helper. Backend URL: .env -> VITE_API_URL
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost/backend/api').replace(/\/$/, '');

function getToken() {
  try { return JSON.parse(localStorage.getItem('pt_auth'))?.token || null; }
  catch { return null; }
}

export async function api(path, { method = 'GET', body } = {}) {
  const token = getToken();
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: {
        ...(isForm ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    throw new Error('Server-ku connect aagala. Internet / backend URL check pannunga.');
  }

  let json = null;
  try { json = await res.json(); } catch { /* not json */ }

  // Token expire / thappu -> logout
  if (res.status === 401 && path !== '/auth/login') {
    localStorage.removeItem('pt_auth');
    window.location.reload();
  }
  if (!res.ok || !json?.success) throw new Error(json?.message || 'Request fail aayiduchu.');
  return json.data;
}