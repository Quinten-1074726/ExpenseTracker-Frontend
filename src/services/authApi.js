const API_BASE = "http://145.24.237.232:8001";

export async function login(username, password) {
  const basic = btoa(`${username}:${password}`);

  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Basic ${basic}`,
    },
  });

  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

export async function validateToken(token) {
  const res = await fetch(`${API_BASE}/secure`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) return false;
  return true;
}
