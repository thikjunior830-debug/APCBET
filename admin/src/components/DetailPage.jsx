import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { adminApi } from "../api/adminApi.js";
import PageHeader from "./PageHeader.jsx";

export default function DetailPage({ title, endpoint, renderActions }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminApi(`/${endpoint}/${id}`)
      .then((result) => setItem(result.data?.item || null))
      .catch((apiError) => setError(apiError.message));
  }, [endpoint, id]);

  return (
    <section>
      <PageHeader title={title} description={`Record ID: ${id}`}>
        {renderActions ? renderActions(item) : null}
      </PageHeader>
      <div className="panel">
        {error ? <div className="error-state">{error}</div> : null}
        {!error && !item ? <div className="empty-state">Loading record...</div> : null}
        {item ? <pre className="json-view">{JSON.stringify(item, null, 2)}</pre> : null}
      </div>
    </section>
  );
}
