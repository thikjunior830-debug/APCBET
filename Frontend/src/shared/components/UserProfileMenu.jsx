import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../core/i18n/useI18n.js";
import { useAuth } from "../../modules/auth/context/useAuth.js";

export default function UserProfileMenu({ onNavigate }) {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("apc-close-profile-menu", close);
    return () => window.removeEventListener("apc-close-profile-menu", close);
  }, []);

  function go(path) {
    setOpen(false);
    onNavigate?.();
    navigate(path);
  }

  function handleLogout() {
    setOpen(false);
    logout();
    onNavigate?.();
    navigate("/");
  }

  return (
    <div className="profile-menu">
      <button
        className="profile-button"
        type="button"
        aria-expanded={open}
        onClick={() => {
          window.dispatchEvent(new Event("apc-close-language-menu"));
          setOpen((value) => !value);
        }}
      >
        {user?.username || t("profile")}
      </button>
      {open ? (
        <div className="profile-dropdown">
          <button type="button" onClick={() => go("/profile")}>{t("profile")}</button>
          <button type="button" onClick={() => go("/wallet")}>{t("wallet")}</button>
          <button type="button" onClick={() => go("/transactions")}>{t("transactions")}</button>
          <button type="button" onClick={handleLogout}>{t("logout")}</button>
        </div>
      ) : null}
    </div>
  );
}
