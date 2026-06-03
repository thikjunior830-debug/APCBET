import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useI18n } from "../../../core/i18n/useI18n.js";
import { useAuth } from "../context/useAuth.js";
import "../Auth.css";

const initialForm = {
  username: "",
  phone: "",
  email: "",
  password: "",
  repeatPassword: "",
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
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
    if (!form.phone.trim()) return setError(`${t("phoneNumber")} is required`);
    if (!form.password) return setError(`${t("password")} is required`);
    if (!form.repeatPassword) return setError(`${t("repeatPassword")} is required`);
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    if (form.password !== form.repeatPassword) return setError("Passwords do not match");

    const email = form.email.trim();

    setIsSubmitting(true);
    try {
      await register({
        username: form.username.trim(),
        phone: form.phone.trim(),
        password: form.password,
        ...(email ? { email } : {}),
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
        <h1>{t("signUpTitle")}</h1>
        <p>{t("signUp")}</p>

        <div className="auth-form">
          <FormField label={t("username")} name="username" value={form.username} onChange={updateField} />
          <FormField label={t("phoneNumber")} name="phone" type="tel" value={form.phone} onChange={updateField} />
          <FormField label="Gmail / Email (optional)" name="email" type="email" value={form.email} onChange={updateField} />
          <FormField label={t("password")} name="password" type="password" value={form.password} onChange={updateField} />
          <FormField
            label={t("repeatPassword")}
            name="repeatPassword"
            type="password"
            value={form.repeatPassword}
            onChange={updateField}
          />

          {error ? <p className="auth-error">{error}</p> : null}

          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? `${t("signUp")}...` : t("signUp")}
          </button>

          <p className="auth-alt">
            {t("alreadyHaveAccount")} <Link to="/login">{t("login")}</Link>
          </p>
        </div>
      </form>
    </section>
  );
}

function FormField({ label, name, type = "text", value, onChange }) {
  return (
    <div className="auth-field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} />
    </div>
  );
}
