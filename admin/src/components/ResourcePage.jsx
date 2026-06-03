import { useEffect, useMemo, useState } from "react";
import { adminApi } from "../api/adminApi.js";
import DataTable from "./DataTable.jsx";
import PageHeader from "./PageHeader.jsx";

export default function ResourcePage({ title, description, endpoint, columns }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setStatus("loading");
    adminApi(`/${endpoint}`)
      .then((result) => {
        if (!mounted) return;
        setItems(result.data?.items || []);
        setStatus("ready");
      })
      .catch((apiError) => {
        if (!mounted) return;
        setError(apiError.message);
        setStatus("error");
      });
    return () => {
      mounted = false;
    };
  }, [endpoint]);

  const resolvedColumns = useMemo(() => columns || defaultColumns(items), [columns, items]);

  return (
    <section>
      <PageHeader title={title} description={description}>
        <button className="ghost-button" type="button" onClick={() => window.location.reload()}>
          Refresh
        </button>
      </PageHeader>

      <div className="panel">
        {status === "loading" ? <div className="empty-state">Loading {title.toLowerCase()}...</div> : null}
        {status === "error" ? <div className="error-state">{error}</div> : null}
        {status === "ready" ? <DataTable columns={resolvedColumns} rows={items} /> : null}
      </div>
    </section>
  );
}

function defaultColumns(items) {
  const sample = items?.[0] || {};
  const keys = Object.keys(sample).filter((key) => !["__v"].includes(key)).slice(0, 6);
  return keys.length
    ? keys.map((key) => ({ key, label: key }))
    : [
        { key: "_id", label: "ID" },
        { key: "status", label: "Status" },
        { key: "createdAt", label: "Created" }
      ];
}
