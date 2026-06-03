import Sidebar from "../shared/components/Sidebar";
import Topbar from "../shared/components/Topbar";
import "./MainLayout.css";

export default function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-area">
        <Topbar />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}