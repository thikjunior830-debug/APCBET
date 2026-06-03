import ResourcePage from "../components/ResourcePage.jsx";

export default function RiskPage() {
  return (
    <ResourcePage
      title="Risk"
      description="Risk flags, manual reviews, high-stake alerts, provider mismatches, and payment signals."
      endpoint="riskFlags"
    />
  );
}
