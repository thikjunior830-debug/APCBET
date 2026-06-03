import { Gift, Globe, User, UserPlus } from "lucide-react";

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-logo">
        <span>APC</span> BET
      </div>

      <div className="topbar-actions">
        <button className="promo-btn">
          <Gift size={16} strokeWidth={2.4} />
          Promotions <strong>3</strong>
        </button>

        <button className="lang-btn">
          <Globe size={16} strokeWidth={2.4} />
          EN
        </button>

        <button className="login-btn">
          <User size={16} strokeWidth={2.4} />
          Login
        </button>

        <button className="signup-btn">
          <UserPlus size={16} strokeWidth={2.4} />
          Sign Up
        </button>
      </div>
    </header>
  );
}