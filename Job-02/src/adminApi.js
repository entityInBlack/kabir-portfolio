// The admin's login token is kept in the browser under this name (same as the old pages).
const TOKEN_KEY = 'adminToken';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

// Calls the API with the login token. "body" is sent as JSON.
export async function adminRequest(url, { method = 'GET', body, signal } = {}) {
  const headers = { Authorization: `Bearer ${getToken()}` };
  if (body) headers['Content-Type'] = 'application/json';

  const res = await fetch(url, { method, headers, body: body && JSON.stringify(body), signal });
  const data = await res.json();
  return { ok: res.ok, data };
}
