import ResourcePage from "../components/ResourcePage.jsx";

export default function TransactionsPage() {
  return (
    <ResourcePage
      title="Transactions"
      description="Wallet ledger transactions including admin adjustments, deposits, withdraws, refunds, and provider balance movement."
      endpoint="walletTransactions"
      columns={transactionColumns}
    />
  );
}

const transactionColumns = [
  { key: "referenceId", label: "Reference ID", render: (row) => formatId(row.referenceId) },
  { key: "username", label: "Username", render: (row) => row.userId?.username || "-" },
  { key: "type", label: "Type" },
  { key: "direction", label: "Direction" },
  { key: "amount", label: "Amount", render: (row) => formatMoney(row.amount) },
  { key: "balanceBefore", label: "Balance Before", render: (row) => formatMoney(row.balanceBefore) },
  { key: "balanceAfter", label: "Balance After", render: (row) => formatMoney(row.balanceAfter) },
  { key: "status", label: "Status" },
  { key: "note", label: "Note", render: (row) => row.note || "-" },
  { key: "createdAt", label: "Created At", render: (row) => formatDate(row.createdAt) }
];

function formatId(value) {
  if (!value) return "-";
  if (typeof value === "object") return value._id || value.$oid || JSON.stringify(value);
  return String(value);
}

function formatMoney(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}
