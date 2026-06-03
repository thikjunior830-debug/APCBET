import { useState } from "react";
import { apiRequest } from "../../../core/api/api.js";
import "../../auth/Auth.css";

const initialForm = {
  amount: "",
  method: "Bank Transfer",
  note: ""
};

export default function Deposit() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setStatus("");

    const amount = Number(form.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await apiRequest("/wallet/deposit", {
        method: "POST",
        body: JSON.stringify({
          amount,
          method: form.method,
          note: form.note.trim()
        })
      });
      setStatus(`Deposit request submitted. Status: ${result.data?.deposit?.status || "pending"}`);
      setForm(initialForm);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Deposit</h1>
        <p>Submit a deposit request for admin review.</p>

        <div className="auth-form">
          <div className="auth-field">
            <label htmlFor="deposit-amount">Amount</label>
            <input
              id="deposit-amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={updateField}
              autoFocus
            />
          </div>

          <div className="auth-field">
            <label htmlFor="deposit-method">Method</label>
            <select id="deposit-method" name="method" value={form.method} onChange={updateField}>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="QR Payment">QR Payment</option>
              <option value="Cash Agent">Cash Agent</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="deposit-note">Note</label>
            <textarea id="deposit-note" name="note" rows="4" value={form.note} onChange={updateField} />
          </div>

          {error ? <p className="auth-error">{error}</p> : null}
          {status ? <p className="auth-success">{status}</p> : null}

          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Deposit Request"}
          </button>
        </div>
      </form>
    </section>
  );
}
