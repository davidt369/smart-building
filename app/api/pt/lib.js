import fetch from 'node-fetch';

const BASE = 'http://127.0.0.1:58000/api/v1';

export async function getToken() {
  const authResponse = await fetch(`${BASE}/ticket`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'admin.123' }),
  });
  if (!authResponse.ok) throw new Error('Auth failed');
  const authData = await authResponse.json();
  return authData.response.serviceTicket;
}

export async function proxyGet(path, token) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'X-Auth-Token': token, 'Content-Type': 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Upstream error ${res.status}: ${text}`);
  }
  return res.json();
}
