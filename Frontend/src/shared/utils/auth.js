export function getAuthToken() {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem("apc_access_token") || "";
}

export function getStoredUsername() {
  if (typeof window === "undefined") return "";
  try {
    const user = JSON.parse(window.localStorage.getItem("apc_user") || "null");
    return user?.username || "";
  } catch {
    return "";
  }
}

export function getAuthSnapshot() {
  const token = getAuthToken();
  return {
    token,
    isLoggedIn: Boolean(token),
    username: getStoredUsername(),
  };
}

export function clearStoredAuth() {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem("apc_access_token");
  window.localStorage.removeItem("token");
  window.localStorage.removeItem("apc_user");
  window.localStorage.removeItem("apc_username");
  window.localStorage.removeItem("username");
  window.dispatchEvent(new Event("apc-auth-change"));
}
