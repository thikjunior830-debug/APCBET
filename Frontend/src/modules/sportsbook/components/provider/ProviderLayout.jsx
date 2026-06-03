import { useState } from "react";
import BetSlipPanel from "./BetSlipPanel.jsx";
import "./../../pages/providers/ProviderSports.css";

export default function ProviderLayout({
  provider,
  subtitle,
  children,
  rightPanel = true,
}) {
  const [selections, setSelections] = useState([]);
  const [stake, setStake] = useState("");

  const addSelection = (selection) => {
    setSelections((current) => [...current, selection]);
  };

  const clearSelections = () => {
    setSelections([]);
    setStake("");
  };

  return (
    <div className="provider-page">
      <section className="provider-hero">
        <div>
          <span>APC BET Provider</span>
          <h1>{provider}</h1>
          <p>{subtitle}</p>
        </div>
      </section>

      <div className={rightPanel ? "provider-shell" : "provider-shell single"}>
        <div className="provider-main">
          {typeof children === "function" ? children(addSelection) : children}
        </div>

        {rightPanel && (
          <BetSlipPanel
            selections={selections}
            stake={stake}
            setStake={setStake}
            onClear={clearSelections}
          />
        )}
      </div>
    </div>
  );
}