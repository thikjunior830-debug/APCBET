import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useI18n } from "../../../core/i18n/useI18n.js";
import { useAuth } from "../context/useAuth.js";
import "../Auth.css";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.username.trim()) return setError(`${t("username")} is required`);
    if (!form.password) return setError(`${t("password")} is required`);

    setIsSubmitting(true);
    try {
      await login({
        username: form.username.trim(),
        password: form.password,
      });
      navigate("/");
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <p>{t("loginTitle")}</p>

        <div className="auth-form">
          <div className="auth-field">
            <label htmlFor="username">{t("username")}</label>
            <input id="username" name="username" type="text" value={form.username} onChange={updateField} />
          </div>

          <div className="auth-field">
            <label htmlFor="password">{t("password")}</label>
            <input id="password" name="password" type="password" value={form.password} onChange={updateField} />
          </div>

          {error ? <p className="auth-error">{error}</p> : null}

          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? `${t("login")}...` : t("login")}
          </button>

          <p className="auth-alt">
            {t("dontHaveAccount")} <Link to="/register">{t("signUp")}</Link>
          </p>
        </div>
      </form>
    </section>
  );
}
