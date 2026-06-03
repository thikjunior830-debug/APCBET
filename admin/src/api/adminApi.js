const API_BASE = "http://localhost:5000/api/admin";
const TOKEN_KEY = "apc_admin_token";

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function adminApi(path, options = {}) {
  const token = getAdminToken();
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Admin API request failed");
  }
  return data;
}

export async function createUserAccount(payload) {
  const data = await adminApi("/users/create-account", {
    method: "POST",
    body: JSON.stringify(payload)
  });
  return { data };
}

export function adjustUserWallet(userId, payload) {
  return adminApi(`/users/${userId}/wallet-adjustment`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function resetUserPassword(userId, payload) {
  return adminApi(`/users/${userId}/reset-password`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function approveDeposit(depositId, payload = {}) {
  return adminApi(`/deposits/${depositId}/approve`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function rejectDeposit(depositId, payload = {}) {
  return adminApi(`/deposits/${depositId}/reject`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}
