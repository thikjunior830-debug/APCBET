import ResourcePage from "../components/ResourcePage.jsx";

export default function MatchesPage() {
  return (
    <ResourcePage
      title="Matches"
      description="Match schedule, markets, odds, live status, and settlement state."
      endpoint="matches"
    />
  );
}
