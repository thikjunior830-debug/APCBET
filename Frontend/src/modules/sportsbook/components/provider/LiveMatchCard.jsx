export default function LiveMatchCard({
  match,
  onSelectOdd,
  variant = "default",
  basketball = false,
}) {
  return (
    <article className={`provider-live-card ${variant}`}>
      <div className="live-card-top">
        <span>{match.league}</span>
        <strong>{match.live ? "LIVE" : match.time}</strong>
      </div>

      {basketball && (
        <div className="score-strip">
          <span>Q{match.quarter}</span>
          <strong>
            {match.homeScore} - {match.awayScore}
          </strong>
          <span>{match.clock}</span>
        </div>
      )}

      <div className="provider-teams">
        <h3>{match.home}</h3>
        <span>VS</span>
        <h3>{match.away}</h3>
      </div>

      <div className="provider-market-row">
        {match.odds.map((odd) => (
          <button
            key={`${match.id}-${odd.market}`}
            type="button"
            onClick={() =>
              onSelectOdd({
                match: `${match.home} vs ${match.away}`,
                market: odd.market,
                odd: odd.value,
              })
            }
          >
            <small>{odd.market}</small>
            <strong>{odd.value}</strong>
          </button>
        ))}
      </div>
    </article>
  );
}