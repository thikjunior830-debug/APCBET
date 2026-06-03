import { useCallback, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService.js";
import { AuthContext } from "./authContext.js";

function readStoredUser() {
  if (typeof window === "undefined") return null;

  try {
    return JSON.parse(window.localStorage.getItem("apc_user") || "null");
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => authService.getStoredToken());
  const [user, setUser] = useState(() => readStoredUser());

  useEffect(() => {
    function syncStoredAuth() {
      setToken(authService.getStoredToken());
      setUser(readStoredUser());
    }

    window.addEventListener("storage", syncStoredAuth);
    window.addEventListener("apc-auth-change", syncStoredAuth);

    return () => {
      window.removeEventListener("storage", syncStoredAuth);
      window.removeEventListener("apc-auth-change", syncStoredAuth);
    };
  }, []);

  const applyAuthResult = useCallback((result) => {
    const nextToken = result.data?.token || "";
    const nextUser = result.data?.user || null;
    setToken(nextToken);
    setUser(nextUser);
    return result;
  }, []);

  const register = useCallback(
    async (payload) => applyAuthResult(await authService.register(payload)),
    [applyAuthResult]
  );

  const login = useCallback(
    async (payload) => applyAuthResult(await authService.login(payload)),
    [applyAuthResult]
  );

  const logout = useCallback(() => {
    authService.logout();
    setToken("");
    setUser(null);
  }, []);

  const refreshMe = useCallback(async () => {
    const result = await authService.me();
    const nextUser = result.data?.user || null;
    authService.persistUser(nextUser);
    setUser(nextUser);
    return nextUser;
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isLoggedIn: Boolean(token && user),
      register,
      login,
      logout,
      refreshMe,
    }),
    [token, user, register, login, logout, refreshMe]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
