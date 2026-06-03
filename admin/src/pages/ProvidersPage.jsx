import { useEffect, useState } from "react";
import { adminApi } from "../api/adminApi.js";
import PageHeader from "../components/PageHeader.jsx";

export default function ProvidersPage() {
  const [providers, setProviders] = useState([]);
  const [message, setMessage] = useState("");

  async function loadProviders() {
    try {
      const result = await adminApi("/providers");
      setProviders(result.data?.providers || []);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function syncProvider(providerId) {
    try {
      const result = await adminApi(`/providers/${providerId}/sync`, {
        method: "POST",
        body: JSON.stringify({ reason: "admin_test_sync" }),
      });
      setMessage(result.message || "Provider sync complete");
      await loadProviders();
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadProviders();
  }, []);

  return (
    <section>
      <PageHeader
        title="Providers"
        description="Licensed provider adapter status, API health, last sync, bets, and win/loss. Mock mode is only a development fallback."
      />
      {message ? <div className="error-state">{message}</div> : null}
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              {["Provider", "Mode", "API Health", "Last Sync", "Total Bets", "Win/Loss", "Action"].map((heading) => (
                <th key={heading}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {providers.map((provider) => (
              <tr key={provider.providerId}>
                <td>{provider.providerId}</td>
                <td>{provider.mode}</td>
                <td>{provider.apiHealth}</td>
                <td>{provider.lastSyncAt || "Not synced"}</td>
                <td>{provider.totalBets ?? 0}</td>
                <td>{provider.totalWinLoss ?? 0}</td>
                <td>
                  <button className="ghost-button" type="button" onClick={() => syncProvider(provider.providerId)}>
                    Sync
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
