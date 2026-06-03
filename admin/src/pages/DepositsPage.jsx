import { useEffect, useState } from "react";
import { adminApi, approveDeposit, rejectDeposit } from "../api/adminApi.js";
import DataTable from "../components/DataTable.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function DepositsPage() {
  const [deposits, setDeposits] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [busyId, setBusyId] = useState("");

  const columns = [
    { key: "createdAt", label: "Created", render: (row) => formatDate(row.createdAt) },
    { key: "userId", label: "User", render: (row) => displayUser(row.userId) },
    { key: "amount", label: "Amount", render: (row) => `$${Number(row.amount || 0).toFixed(2)}` },
    { key: "method", label: "Method", render: (row) => row.method || row.paymentMethodId || "-" },
    { key: "note", label: "Note", render: (row) => row.note || "-" },
    { key: "status", label: "Status" },
    {
      key: "actions",
      label: "Actions",
      render: (row) =>
        row.status === "pending" ? (
          <div className="table-actions">
            <button type="button" disabled={busyId === row._id} onClick={() => handleApprove(row)}>
              Approve
            </button>
            <button type="button" disabled={busyId === row._id} onClick={() => handleReject(row)}>
              Reject
            </button>
          </div>
        ) : (
          <span>Reviewed</span>
        )
    }
  ];

  useEffect(() => {
    loadDeposits();
  }, []);

  function loadDeposits({ keepMessage = false } = {}) {
    setStatus("loading");
    setError("");
    if (!keepMessage) setActionMessage("");

    return adminApi("/deposits?status=pending")
      .then((result) => {
        setDeposits(result.data?.items || []);
        setStatus("ready");
      })
      .catch((apiError) => {
        setError(apiError.message);
        setStatus("error");
      });
  }

  async function handleApprove(deposit) {
    setBusyId(deposit._id);
    setError("");
    setActionMessage("");

    try {
      await approveDeposit(deposit._id, { note: "Deposit approved by admin" });
      setActionMessage("Deposit approved and wallet credited.");
      await loadDeposits({ keepMessage: true });
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setBusyId("");
    }
  }

  async function handleReject(deposit) {
    setBusyId(deposit._id);
    setError("");
    setActionMessage("");

    try {
      await rejectDeposit(deposit._id, { note: "Deposit rejected by admin" });
      setActionMessage("Deposit rejected.");
      await loadDeposits({ keepMessage: true });
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setBusyId("");
    }
  }

  return (
    <section>
      <PageHeader title="Deposits" description="Pending deposit requests. Wallet credit happens only after admin approval.">
        <button className="ghost-button" type="button" onClick={loadDeposits}>
          Refresh
        </button>
      </PageHeader>

      {actionMessage ? (
        <div className="success-state">
          <strong>{actionMessage}</strong>
        </div>
      ) : null}

      <div className="panel">
        {status === "loading" ? <div className="empty-state">Loading deposits...</div> : null}
        {status === "error" ? <div className="error-state">{error}</div> : null}
        {status === "ready" ? <DataTable columns={columns} rows={deposits} emptyText="No pending deposits found." /> : null}
      </div>
    </section>
  );
}

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}

function displayUser(userId) {
  if (!userId) return "-";
  if (typeof userId === "object") return userId.username || userId._id || userId.id || "-";
  return userId;
}
