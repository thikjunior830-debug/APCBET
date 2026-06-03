import { useEffect, useState } from "react";
import { adminApi } from "../api/adminApi.js";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";

const resources = [
  ["users", "Users"],
  ["bets", "Bets"],
  ["deposits", "Deposits"],
  ["withdraws", "Withdraws"],
  ["riskFlags", "Risk Flags"],
  ["kyc", "KYC Reviews"]
];

export default function DashboardPage() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    Promise.all(
      resources.map(([endpoint]) =>
        adminApi(`/${endpoint}?limit=1`)
          .then((result) => [endpoint, result.data?.total || 0])
          .catch(() => [endpoint, "—"])
      )
    ).then((entries) => setStats(Object.fromEntries(entries)));
  }, []);

  return (
    <section>
      <PageHeader
        title="Admin Dashboard"
        description="Monitor users, bets, deposits, withdraws, risk, KYC, providers, and audit activity through backend-admin APIs."
      />
      <div className="stats-grid">
        {resources.map(([endpoint, label]) => (
          <StatCard key={endpoint} label={label} value={stats[endpoint] ?? "..."} note="Backend source of truth" />
        ))}
      </div>
      <div className="panel compliance-panel">
        <h2>Compliance Guardrails</h2>
        <p>
          Admin actions must go through `/api/admin`. Wallet balances, bet placement, settlement, deposits, withdraws,
          refunds, provider transactions, and audit logs are controlled by backend services only.
        </p>
      </div>
    </section>
  );
}
