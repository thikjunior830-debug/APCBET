import { apiRequest } from "../../../core/api/api.js";
import { clearStoredAuth, getAuthToken } from "../../../shared/utils/auth.js";

export function getStoredToken() {
  return getAuthToken();
}

export function persistUser(user) {
  if (user) {
    localStorage.setItem("apc_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("apc_user");
  }
  window.dispatchEvent(new Event("apc-auth-change"));
}

function persistAuth(result) {
  const token = result.data?.token;
  const user = result.data?.user;

  if (token) {
    localStorage.setItem("apc_access_token", token);
  }

  persistUser(user || null);
  return result;
}

export async function register(payload) {
  return persistAuth(
    await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    })
  );
}

export async function login(payload) {
  return persistAuth(
    await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    })
  );
}

export async function me() {
  return apiRequest("/auth/me");
}

export function logout() {
  clearStoredAuth();
}

export async function getBalance() {
  return apiRequest("/users/balance");
}

export const registerUser = register;
export const loginUser = login;
