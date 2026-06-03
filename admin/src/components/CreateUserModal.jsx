import { useState } from "react";
import { createUserAccount } from "../api/adminApi.js";

export default function CreateUserModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    repeatPassword: ""
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdResult, setCreatedResult] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.username.trim()) return setError("Username is required");
    if (!form.phone.trim()) return setError("Phone number is required");
    if (!form.password) return setError("Password is required");
    if (!form.repeatPassword) return setError("Repeat password is required");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    if (form.password !== form.repeatPassword) return setError("Passwords do not match");

    const email = form.email.trim();

    setIsSubmitting(true);
    try {
      const response = await createUserAccount({
        username: form.username.trim(),
        phone: form.phone.trim(),
        password: form.password,
        repeatPassword: form.repeatPassword,
        ...(email ? { email } : {})
      });
      setCreatedResult({
        user: response.data.user
      });
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDone() {
    if (createdResult) {
      setCreatedResult(null);
      setForm({ username: "", phone: "", email: "", password: "", repeatPassword: "" });
      setError("");
      onCreated();
      return;
    }

    onClose();
  }

  if (createdResult) {
    return (
      <div className="modal-backdrop" role="presentation" onMouseDown={handleDone}>
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="create-user-title" onMouseDown={(event) => event.stopPropagation()}>
          <div className="modal-header">
            <div>
              <h2 id="create-user-title">User Created Successfully</h2>
            </div>
            <button className="modal-close" type="button" onClick={handleDone} aria-label="Close modal">
              ×
            </button>
          </div>

          <div className="modal-form">
            <div className="success-state create-user-success">
              <div className="detail-list">
                <span>Username: {createdResult.user?.username}</span>
                <span>Phone Number: {createdResult.user?.phone}</span>
                <span>Email: {createdResult.user?.email || "-"}</span>
              </div>
              <p>User can login with the username and password entered.</p>
            </div>

            <div className="modal-actions">
              <button className="ghost-button" type="button" onClick={handleDone}>
                Done
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleDone}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="create-user-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="create-user-title">Create User</h2>
            <p>Create a player account with an operator-set login password.</p>
          </div>
          <button className="modal-close" type="button" onClick={handleDone} aria-label="Close modal">
            ×
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input name="username" value={form.username} onChange={updateField} autoFocus />
          </label>
          <label>
            Phone Number
            <input name="phone" value={form.phone} onChange={updateField} />
          </label>
          <label>
            Gmail / Email (Optional)
            <input name="email" type="email" value={form.email} onChange={updateField} />
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} />
          </label>
          <label>
            Repeat Password
            <input name="repeatPassword" type="password" value={form.repeatPassword} onChange={updateField} />
          </label>

          {error ? <div className="error-state">{error}</div> : null}

          <div className="modal-actions">
            <button className="ghost-button secondary-button" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="ghost-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create User"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
