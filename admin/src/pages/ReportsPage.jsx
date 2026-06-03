import { useEffect, useState } from "react";
import { adminApi } from "../api/adminApi.js";
import PageHeader from "../components/PageHeader.jsx";

export default function ReportsPage() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    adminApi("/reports/summary")
      .then((result) => setSummary(result.data))
      .catch(() => setSummary(null));
  }, []);

  return (
    <section>
      <PageHeader title="Reports" description="Operational reporting placeholders for finance, risk, player activity, and provider reconciliation." />
      <div className="report-grid">
        {[
          ["Users", summary?.users ?? "—"],
          ["Bets", summary?.bets ?? "—"],
          ["Deposits", summary?.deposits ?? "—"],
          ["Withdraws", summary?.withdraws ?? "—"],
          ["Open Risk Flags", summary?.openRiskFlags ?? "—"],
          ["Provider Reconciliation", "Pending rules"]
        ].map(([title, value]) => (
          <article className="panel report-card" key={title}>
            <span>Report</span>
            <h2>{title}</h2>
            <p>{value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
