import ResourcePage from "../components/ResourcePage.jsx";

export default function SettingsPage() {
  return (
    <ResourcePage
      title="Settings"
      description="Payment methods and platform controls. Real payment integrations are not connected yet."
      endpoint="paymentMethods"
    />
  );
}
