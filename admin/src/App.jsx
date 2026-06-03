import { Navigate, Route, Routes } from "react-router-dom";
import { getAdminToken } from "./api/adminApi.js";
import AdminLayout from "./layouts/AdminLayout.jsx";
import AuditLogsPage from "./pages/AuditLogsPage.jsx";
import BetDetailPage from "./pages/BetDetailPage.jsx";
import BetsPage from "./pages/BetsPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import DepositsPage from "./pages/DepositsPage.jsx";
import KycPage from "./pages/KycPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MatchesPage from "./pages/MatchesPage.jsx";
import ProvidersPage from "./pages/ProvidersPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import RiskPage from "./pages/RiskPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import TransactionsPage from "./pages/TransactionsPage.jsx";
import UserDetailPage from "./pages/UserDetailPage.jsx";
import UsersPage from "./pages/UsersPage.jsx";
import WithdrawsPage from "./pages/WithdrawsPage.jsx";

function ProtectedRoute() {
  if (!getAdminToken()) return <Navigate to="/admin/login" replace />;
  return <AdminLayout />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin" replace />} />
      <Route path="/admin/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<DashboardPage />} />
        <Route path="/admin/users" element={<UsersPage />} />
        <Route path="/admin/users/:id" element={<UserDetailPage />} />
        <Route path="/admin/bets" element={<BetsPage />} />
        <Route path="/admin/bets/:id" element={<BetDetailPage />} />
        <Route path="/admin/matches" element={<MatchesPage />} />
        <Route path="/admin/providers" element={<ProvidersPage />} />
        <Route path="/admin/deposits" element={<DepositsPage />} />
        <Route path="/admin/withdraws" element={<WithdrawsPage />} />
        <Route path="/admin/transactions" element={<TransactionsPage />} />
        <Route path="/admin/reports" element={<ReportsPage />} />
        <Route path="/admin/risk" element={<RiskPage />} />
        <Route path="/admin/kyc" element={<KycPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
        <Route path="/admin/audit-logs" element={<AuditLogsPage />} />
      </Route>
    </Routes>
  );
}
