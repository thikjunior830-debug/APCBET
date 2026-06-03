const fallbackOdds = [
  { label: "Home", value: 1.8 },
  { label: "Draw", value: 3.2 },
  { label: "Away", value: 2.1 },
];

function normalizeOdds(odds) {
  if (Array.isArray(odds)) {
    return odds.map((odd, index) => {
      if (typeof odd === "object" && odd !== null) {
        return {
          label: odd.label || `Odd ${index + 1}`,
          value: odd.value ?? "-",
        };
      }

      return {
        label: fallbackOdds[index]?.label || `Odd ${index + 1}`,
        value: odd ?? "-",
      };
    });
  }

  if (odds && typeof odds === "object") {
    return [
      { label: "Home", value: odds.home ?? 1.8 },
      { label: "Draw", value: odds.draw ?? 3.2 },
      { label: "Away", value: odds.away ?? 2.1 },
    ];
  }

  return fallbackOdds;
}

export default function MatchCard({ match }) {
  const oddsList = normalizeOdds(match?.odds);

  return (
    <article className="match-card">
      <div className="match-top">
        <span>{match?.league || "APC BET League"}</span>
        <strong>{match?.time || "Upcoming"}</strong>
      </div>

      <div className="teams">
        <h3>{match?.home || match?.teamA || "Home Team"}</h3>
        <span>VS</span>
        <h3>{match?.away || match?.teamB || "Away Team"}</h3>
      </div>

      <div className="odds-row">
        {oddsList.map((odd) => (
          <button key={odd.label} type="button">
            <small>{odd.label}</small>
            <strong>{Number(odd.value).toFixed(2)}</strong>
          </button>
        ))}
      </div>
    </article>
  );
}