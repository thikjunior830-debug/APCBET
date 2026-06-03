import { useState } from "react";
import { resetUserPassword } from "../api/adminApi.js";
import DetailPage from "../components/DetailPage.jsx";
import ResetUserPasswordModal from "../components/ResetUserPasswordModal.jsx";

export default function UserDetailPage() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function closeModal() {
    setSelectedUser(null);
    setLoading(false);
    setError("");
  }

  async function handlePasswordReset(payload) {
    setError("");

    if (!selectedUser) {
      setError("No user selected");
      return null;
    }
    if (!payload.note) {
      setError("Note is required");
      return null;
    }
    if (!payload.newPassword) {
      setError("New password is required");
      return null;
    }
    if (payload.newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return null;
    }

    setLoading(true);
    try {
      return await resetUserPassword(selectedUser._id || selectedUser.id, payload);
    } catch (apiError) {
      setError(apiError.message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <DetailPage
        title="User Detail"
        endpoint="users"
        renderActions={(user) =>
          user ? (
            <button className="ghost-button" type="button" onClick={() => setSelectedUser(user)}>
              Reset Password
            </button>
          ) : null
        }
      />
      {selectedUser ? (
        <ResetUserPasswordModal
          user={selectedUser}
          loading={loading}
          error={error}
          onClose={closeModal}
          onSubmit={handlePasswordReset}
        />
      ) : null}
    </>
  );
}
