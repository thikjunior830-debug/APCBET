export default function OddsTable({ leagues, onSelectOdd, compact = false }) {
  return (
    <div className={`odds-table-wrap ${compact ? "compact" : ""}`}>
      {leagues.map((league) => (
        <section className="league-board" key={league.name}>
          <div className="league-heading">
            <h3>{league.name}</h3>
            <span>{league.matches.length} matches</span>
          </div>

          <div className="odds-table">
            <div className="odds-head">
              <span>Match</span>
              <span>Home</span>
              <span>Draw</span>
              <span>Away</span>
              <span>Over</span>
              <span>Under</span>
            </div>

            {league.matches.map((match) => (
              <div className="odds-row-board" key={match.id}>
                <div className="match-cell">
                  <strong>{match.home}</strong>
                  <small>vs {match.away}</small>
                  <em>{match.time}</em>
                </div>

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
                    {odd.value}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}