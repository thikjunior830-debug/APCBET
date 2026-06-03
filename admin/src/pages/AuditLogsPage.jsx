import ResourcePage from "../components/ResourcePage.jsx";

export default function AuditLogsPage() {
  return (
    <ResourcePage
      title="Audit Logs"
      description="Immutable-style audit trail for admin and system actions."
      endpoint="auditLogs"
      columns={auditLogColumns}
    />
  );
}

const auditLogColumns = [
  { key: "action", label: "Action" },
  { key: "actorType", label: "Actor" },
  { key: "adminId", label: "Admin ID", render: (row) => formatId(row.adminId || row.actorId) },
  { key: "targetType", label: "Target Type", render: (row) => row.targetType || row.entityType || "-" },
  { key: "targetId", label: "Target ID", render: (row) => formatId(row.targetId || row.entityId) },
  { key: "note", label: "Note", render: (row) => row.note || "-" },
  { key: "createdAt", label: "Created At", render: (row) => formatDate(row.createdAt) }
];

function formatId(value) {
  if (!value) return "-";
  if (typeof value === "object") return value._id || value.$oid || JSON.stringify(value);
  return String(value);
}

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}
