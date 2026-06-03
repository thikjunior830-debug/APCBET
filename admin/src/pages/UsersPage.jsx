import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adjustUserWallet, adminApi, resetUserPassword } from "../api/adminApi.js";
import AdminWalletAdjustmentModal from "../components/AdminWalletAdjustmentModal.jsx";
import CreateUserModal from "../components/CreateUserModal.jsx";
import DataTable from "../components/DataTable.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ResetUserPasswordModal from "../components/ResetUserPasswordModal.jsx";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [adjustModalOpen, setAdjustModalOpen] = useState(false);
  const [adjustmentLoading, setAdjustmentLoading] = useState(false);
  const [adjustmentError, setAdjustmentError] = useState("");
  const [adjustmentSuccess, setAdjustmentSuccess] = useState("");
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const columns = [
    { key: "username", label: "Username" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email", render: (row) => row.email || "-" },
    { key: "balance", label: "Balance", render: (row) => `$${Number(row.wallet?.balance ?? row.balance ?? 0).toFixed(2)}` },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At", render: (row) => formatDate(row.createdAt) },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="table-actions">
          <Link to={`/admin/users/${row._id || row.id}`}>View</Link>
          <button type="button" onClick={() => openAdjustModal(row)}>Adjust Wallet</button>
          <button type="button" onClick={() => openResetModal(row)}>Reset Password</button>
          <span>Block/Suspend</span>
        </div>
      )
    }
  ];

  function loadUsers(searchValue = activeSearch) {
    setStatus("loading");
    setError("");
    const query = searchValue ? `?search=${encodeURIComponent(searchValue)}` : "";
    return adminApi(`/users${query}`)
      .then((result) => {
        setUsers(result.data?.items || result.users || []);
        setStatus("ready");
      })
      .catch((apiError) => {
        setError(apiError.message);
        setStatus("error");
      });
  }

  useEffect(() => {
    let mounted = true;
    setStatus("loading");
    adminApi("/users")
      .then((result) => {
        if (!mounted) return;
        setUsers(result.data?.items || result.users || []);
        setStatus("ready");
      })
      .catch((apiError) => {
        if (!mounted) return;
        setError(apiError.message);
        setStatus("error");
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function handleCreated() {
    setModalOpen(false);
    await loadUsers();
  }

  function openAdjustModal(user) {
    setSelectedUser(user);
    setAdjustmentError("");
    setAdjustmentSuccess("");
    setAdjustModalOpen(true);
  }

  function openResetModal(user) {
    setSelectedUser(user);
    setResetError("");
    setResetModalOpen(true);
  }

  function closeResetModal() {
    setResetModalOpen(false);
    setSelectedUser(null);
    setResetLoading(false);
    setResetError("");
  }

  function closeAdjustModal() {
    setAdjustModalOpen(false);
    setSelectedUser(null);
    setAdjustmentLoading(false);
    setAdjustmentError("");
  }

  async function handleWalletAdjustment(payload) {
    setAdjustmentError("");
    setAdjustmentSuccess("");

    if (!selectedUser) return setAdjustmentError("No user selected");
    if (!payload.amount || payload.amount <= 0) return setAdjustmentError("Amount must be greater than 0");
    if (!payload.note) return setAdjustmentError("Note is required");

    setAdjustmentLoading(true);
    try {
      const result = await adjustUserWallet(selectedUser._id || selectedUser.id, payload);
      setAdjustmentSuccess(result.message || "Wallet adjusted successfully");
      closeAdjustModal();
      await loadUsers();
    } catch (apiError) {
      setAdjustmentError(apiError.message);
    } finally {
      setAdjustmentLoading(false);
    }
  }

  async function handlePasswordReset(payload) {
    setResetError("");

    if (!selectedUser) {
      setResetError("No user selected");
      return null;
    }
    if (!payload.note) {
      setResetError("Note is required");
      return null;
    }
    if (!payload.newPassword) {
      setResetError("New password is required");
      return null;
    }
    if (payload.newPassword.length < 6) {
      setResetError("New password must be at least 6 characters");
      return null;
    }

    setResetLoading(true);
    try {
      const result = await resetUserPassword(selectedUser._id || selectedUser.id, payload);
      return result;
    } catch (apiError) {
      setResetError(apiError.message);
      return null;
    } finally {
      setResetLoading(false);
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    const nextSearch = searchInput.trim();
    setActiveSearch(nextSearch);
    loadUsers(nextSearch);
  }

  function clearSearch() {
    setSearchInput("");
    setActiveSearch("");
    loadUsers("");
  }

  return (
    <section>
      <PageHeader title="Users" description="Player accounts, wallet snapshots, status, and KYC state.">
        <div className="page-action-row">
          <button className="ghost-button" type="button" onClick={() => setModalOpen(true)}>
            Create User
          </button>
          <button className="ghost-button secondary-button" type="button" onClick={() => loadUsers()}>
            Refresh
          </button>
        </div>
      </PageHeader>

      {adjustmentSuccess ? (
        <div className="success-state">
          <strong>{adjustmentSuccess}</strong>
        </div>
      ) : null}

      <div className="panel">
        <form className="users-search" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            placeholder="Search username / phone / email"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />
          <button className="ghost-button" type="submit">
            Search
          </button>
          <button className="ghost-button secondary-button" type="button" onClick={clearSearch}>
            Clear
          </button>
        </form>
        {status === "loading" ? <div className="empty-state">Loading users...</div> : null}
        {status === "error" ? <div className="error-state">{error}</div> : null}
        {status === "ready" && users.length ? <DataTable columns={columns} rows={users} /> : null}
        {status === "ready" && !users.length ? (
          <div className="empty-state users-empty">
            <p>No users found.</p>
            <button className="ghost-button" type="button" onClick={() => setModalOpen(true)}>
              Create User
            </button>
          </div>
        ) : null}
      </div>

      {modalOpen ? <CreateUserModal onClose={() => setModalOpen(false)} onCreated={handleCreated} /> : null}
      {adjustModalOpen ? (
        <AdminWalletAdjustmentModal
          user={selectedUser}
          loading={adjustmentLoading}
          error={adjustmentError}
          onClose={closeAdjustModal}
          onSubmit={handleWalletAdjustment}
        />
      ) : null}
      {resetModalOpen ? (
        <ResetUserPasswordModal
          user={selectedUser}
          loading={resetLoading}
          error={resetError}
          onClose={closeResetModal}
          onSubmit={handlePasswordReset}
        />
      ) : null}
    </section>
  );
}

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}
