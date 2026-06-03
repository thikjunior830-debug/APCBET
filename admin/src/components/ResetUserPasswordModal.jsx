import { useState } from "react";

const initialForm = {
  newPassword: "",
  repeatPassword: "",
  note: ""
};

export default function ResetUserPasswordModal({
  user,
  loading,
  error,
  onClose,
  onSubmit
}) {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [localError, setLocalError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLocalError("");

    if (!form.newPassword) return setLocalError("New password is required");
    if (!form.repeatPassword) return setLocalError("Repeat password is required");
    if (form.newPassword.length < 6) return setLocalError("New password must be at least 6 characters");
    if (form.newPassword !== form.repeatPassword) return setLocalError("Passwords do not match");
    if (!form.note.trim()) return setLocalError("Note is required");

    const resetResult = await onSubmit({
      newPassword: form.newPassword,
      repeatPassword: form.repeatPassword,
      note: form.note.trim()
    });
    if (!resetResult) return;
    setResult(resetResult);
  }

  function handleDone() {
    setResult(null);
    setForm(initialForm);
    setLocalError("");
    onClose();
  }

  if (result) {
    return (
      <div className="modal-backdrop" role="presentation" onMouseDown={handleDone}>
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="reset-password-title" onMouseDown={(event) => event.stopPropagation()}>
          <div className="modal-header">
            <div>
              <h2 id="reset-password-title">Password reset successfully</h2>
            </div>
            <button className="modal-close" type="button" onClick={handleDone} aria-label="Close modal">
              x
            </button>
          </div>

          <div className="modal-form">
            <div className="success-state">
              <div className="detail-list">
                <span>Username: {result.user?.username}</span>
                <span>Status: {result.user?.status}</span>
              </div>
              <p>User can login with the new password entered by admin.</p>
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
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="reset-password-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="reset-password-title">Reset Password - {user?.username}</h2>
            <p>Old password cannot be recovered. This creates a new password and is saved to audit logs.</p>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close modal">
            x
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            New Password
            <input
              name="newPassword"
              type="password"
              minLength="6"
              value={form.newPassword}
              onChange={updateField}
              autoFocus
            />
          </label>

          <label>
            Repeat Password
            <input
              name="repeatPassword"
              type="password"
              minLength="6"
              value={form.repeatPassword}
              onChange={updateField}
            />
          </label>

          <label>
            Note
            <textarea name="note" required rows="4" value={form.note} onChange={updateField} />
          </label>

          {localError || error ? <div className="error-state">{localError || error}</div> : null}

          <div className="modal-actions">
            <button className="ghost-button secondary-button" type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button className="ghost-button" type="submit" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
