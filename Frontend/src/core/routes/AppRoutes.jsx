import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout.jsx";
import PsdPage from "../../shared/components/PsdPage.jsx";
import ProtectedRoute from "../../shared/components/ProtectedRoute.jsx";

const Home = lazy(() => import("../../modules/sportsbook/pages/Home.jsx"));
const Sports = lazy(() => import("../../modules/sportsbook/pages/Sports.jsx"));
const Matches = lazy(() => import("../../modules/sportsbook/pages/Matches.jsx"));

const Casino = lazy(() => import("../../modules/casino/pages/Casino.jsx"));
const Slots = lazy(() => import("../../modules/casino/slots/Slots.jsx"));
const Crash = lazy(() => import("../../modules/crash/pages/Crash.jsx"));
const Lottery = lazy(() => import("../../modules/lottery/pages/Lottery.jsx"));
const Cockfight = lazy(() => import("../../modules/cockfight/Cockfight.jsx"));
const Wallet = lazy(() => import("../../modules/wallet/pages/Wallet.jsx"));
const Deposit = lazy(() => import("../../modules/wallet/pages/Deposit.jsx"));
const Login = lazy(() => import("../../modules/auth/pages/Login.jsx"));
const Register = lazy(() => import("../../modules/auth/pages/Register.jsx"));

const SabaSports = lazy(() => import("../../modules/sportsbook/pages/providers/SabaSports.jsx"));
const BtiSports = lazy(() => import("../../modules/sportsbook/pages/providers/BtiSports.jsx"));
const Cmd368Sports = lazy(() => import("../../modules/sportsbook/pages/providers/Cmd368Sports.jsx"));
const FbSports = lazy(() => import("../../modules/sportsbook/pages/providers/FbSports.jsx"));

function PageLoader() {
  return (
    <section className="placeholder-page">
      <span>APC BET</span>
      <h1>Loading...</h1>
      <p>Please wait while the page loads.</p>
    </section>
  );
}

function ProtectedPlaceholder({ title }) {
  return (
    <ProtectedRoute>
      <section className="placeholder-page">
        <span>APC BET</span>
        <h1>{title}</h1>
      </section>
    </ProtectedRoute>
  );
}

function PublicPlaceholder({ title }) {
  return (
    <section className="placeholder-page">
      <span>APC BET</span>
      <h1>{title}</h1>
    </section>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/sports" element={<Sports />} />
          <Route path="/sports/live" element={<Matches />} />
          <Route path="/matches" element={<Matches />} />

          <Route path="/casino" element={<Casino />} />
          <Route path="/slots" element={<Slots />} />
          <Route path="/crash" element={<Crash />} />
          <Route path="/cockfight" element={<Cockfight />} />
          <Route path="/lottery" element={<Lottery />} />
          <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
          <Route path="/deposit" element={<ProtectedRoute><Deposit /></ProtectedRoute>} />
          <Route path="/withdraw" element={<ProtectedPlaceholder title="Withdraw" />} />
          <Route path="/transactions" element={<ProtectedPlaceholder title="Transactions" />} />
          <Route path="/profile" element={<ProtectedPlaceholder title="Profile" />} />
          <Route path="/security" element={<ProtectedPlaceholder title="Security" />} />
          <Route path="/responsible-gambling" element={<ProtectedPlaceholder title="Responsible Gambling" />} />
          <Route path="/account-limits" element={<ProtectedPlaceholder title="Account Limits" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<PublicPlaceholder title="Forgot Password" />} />

          <Route path="/sports/saba" element={<SabaSports />} />
          <Route path="/sports/bti" element={<BtiSports />} />
          <Route path="/sports/cmd368" element={<Cmd368Sports />} />
          <Route path="/sports/fbsports" element={<FbSports />} />
          <Route path="/sports/ug-basketball" element={<PsdPage title="SPORTS" type="sports" />} />
          <Route path="/sports/sbo-basketball" element={<PsdPage title="SPORTS" type="sports" />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
