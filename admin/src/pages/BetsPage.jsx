import { Link } from "react-router-dom";
import ResourcePage from "../components/ResourcePage.jsx";

export default function BetsPage() {
  return (
    <ResourcePage
      title="Bets"
      description="Bet placement and settlement records from backend services."
      endpoint="bets"
      columns={[
        { key: "matchName", label: "Match" },
        { key: "selectionLabel", label: "Pick" },
        { key: "odds", label: "Odds" },
        { key: "stake", label: "Stake" },
        { key: "status", label: "Status" },
        { key: "_id", label: "Open", render: (row) => <Link to={`/admin/bets/${row._id}`}>View</Link> }
      ]}
    />
  );
}
