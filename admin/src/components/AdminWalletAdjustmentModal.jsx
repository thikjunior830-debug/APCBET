import { useState } from "react";

const initialForm = {
  direction: "credit",
  type: "deposit",
  amount: "",
  note: ""
};

export default function AdminWalletAdjustmentModal({
  user,
  loading,
  error,
  onClose,
  onSubmit
}) {
  const [form, setForm] = useState(initialForm);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      direction: form.direction,
      type: form.type,
      amount: Number(form.amount),
      note: form.note.trim()
    });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="adjust-wallet-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="adjust-wallet-title">Adjust Wallet - {user?.username}</h2>
            <p>All wallet changes are backend-controlled and saved to audit logs.</p>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            Direction
            <select name="direction" value={form.direction} onChange={updateField}>
              <option value="credit">Add Money</option>
              <option value="debit">Remove Money</option>
            </select>
          </label>

          <label>
            Type
            <select name="type" value={form.type} onChange={updateField}>
              <option value="deposit">deposit</option>
              <option value="withdraw">withdraw</option>
              <option value="bonus">bonus</option>
              <option value="refund">refund</option>
              <option value="adjustment">adjustment</option>
            </select>
          </label>

          <label>
            Amount
            <input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={updateField} required />
          </label>

          <label>
            Note
            <textarea name="note" required rows="4" value={form.note} onChange={updateField} />
          </label>

          {error ? <div className="error-state">{error}</div> : null}

          <div className="modal-actions">
            <button className="ghost-button secondary-button" type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button className="ghost-button" type="submit" disabled={loading}>
              {loading ? "Saving..." : "Confirm Adjustment"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
