import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearAdminToken } from "../api/adminApi.js";
import { adminNavigation } from "../data/navigation.js";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    clearAdminToken();
    navigate("/admin/login", { replace: true });
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className={`admin-shell ${sidebarOpen ? "sidebar-open" : ""}`}>
      <aside className={`admin-sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="admin-brand">
          <strong>APC</strong>
          <span>BET ADMIN</span>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {adminNavigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === "/admin"} onClick={closeSidebar}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {sidebarOpen && <div className="admin-overlay" onClick={closeSidebar} />}

      <div className="admin-main">
        <header className="admin-topbar-mobile">
          <button type="button" className="ghost-button admin-hamburger" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            ☰
          </button>
          <strong>APC Admin</strong>
          <button type="button" className="ghost-button" onClick={logout}>
            Sign out
          </button>
        </header>

        <header className="admin-topbar">
          <div>
            <span className="topbar-label">Operations Console</span>
            <strong>Backend-controlled wallet and risk operations</strong>
          </div>
          <button type="button" className="ghost-button" onClick={logout}>
            Sign out
          </button>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
