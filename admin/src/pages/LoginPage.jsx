import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../api/adminApi.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = {
        data: await adminApi("/auth/login", {
          method: "POST",
          body: JSON.stringify(form)
        })
      };
      const token = response.data?.token;
      const admin = response.data?.admin;

      if (!token) {
        console.log(response.data);
        setError("Login response missing token");
        return;
      }

      localStorage.setItem("apc_admin_token", token);
      localStorage.setItem("apc_admin_user", JSON.stringify(admin));
      navigate("/admin", { replace: true });
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-screen">
      <form className="login-card" onSubmit={submit}>
        <div className="login-mark">APC</div>
        <h1>Admin Login</h1>
        <p>Access the APC BET operations console.</p>
        <label>
          Username
          <input
            value={form.username}
            onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
            autoComplete="username"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            autoComplete="current-password"
          />
        </label>
        {error ? <div className="error-state">{error}</div> : null}
        <button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Login"}
        </button>
      </form>
    </main>
  );
}
