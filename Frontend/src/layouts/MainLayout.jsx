import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../shared/components/Sidebar.jsx";
import LanguageSwitcher from "../shared/components/LanguageSwitcher.jsx";
import UserProfileMenu from "../shared/components/UserProfileMenu.jsx";
import { useI18n } from "../core/i18n/useI18n.js";
import { useAuth } from "../modules/auth/context/useAuth.js";
import { getBalance } from "../modules/auth/services/authService.js";
import logo from "../assets/logos/apc-logo.png";
import "./MainLayout.css";

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wallet, setWallet] = useState({ balance: null, status: "idle" });
  const { isLoggedIn, user } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    if (!isLoggedIn) {
      setWallet({ balance: null, status: "anonymous" });
      return;
    }

    setWallet((current) => ({ ...current, status: "loading" }));

    getBalance()
      .then((result) => {
        if (!active) return;
        const nextBalance = result.data?.balance;
        setWallet({
          balance: Number.isFinite(Number(nextBalance)) ? Number(nextBalance) : null,
          status: "ready",
        });
      })
      .catch(() => {
        if (!active) return;
        setWallet({ balance: null, status: "error" });
      });

    return () => {
      active = false;
    };
  }, [isLoggedIn, user]);

  const walletLabel = wallet.status === "ready" && wallet.balance !== null ? `${t("mainWallet")} $${wallet.balance.toFixed(2)}` : `${t("mainWallet")} --`;

  return (
    <div className="app-shell">
      <Sidebar isOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
      {menuOpen ? <button className="menu-overlay" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} /> : null}

      <div className="main-layout">
        <header className="site-header">
          <div className="header-left">
            <button
              className="menu-button"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
            <div className="brand-wordmark" aria-label="APC BET">
              <img src={logo} alt="" />
              <span>APC BET</span>
            </div>
          </div>
          <div className="header-actions">
            {isLoggedIn ? (
              <>
                <button type="button" className="wallet-chip" onClick={() => navigate("/wallet")}> 
                  <span className="wallet-chip-label">{walletLabel}</span>
                </button>
                <button type="button" className="deposit-button" onClick={() => navigate("/deposit")}> 
                  <span className="deposit-button-text">{t("deposit")}</span>
                  <span className="deposit-button-short">Dep</span>
                </button>
                <UserProfileMenu onNavigate={() => setMenuOpen(false)} />
              </>
            ) : (
              <>
                <button type="button" className="header-login" onClick={() => navigate("/login") }>
                  {t("login")}
                </button>
                <button type="button" className="header-signup" onClick={() => navigate("/register")}>
                  {t("signUp")}
                </button>
              </>
            )}
            <LanguageSwitcher />
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
