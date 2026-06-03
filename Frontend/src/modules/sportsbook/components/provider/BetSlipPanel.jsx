export default function BetSlipPanel({ selections, stake, setStake, onClear }) {
  const stakeNumber = Number(stake) || 0;

  const totalOdds =
    selections.length > 0
      ? selections.reduce((total, item) => total * Number(item.odd), 1)
      : 0;

  const payout = stakeNumber > 0 && totalOdds > 0 ? stakeNumber * totalOdds : 0;

  return (
    <aside className="provider-betslip">
      <div className="provider-panel-title">
        <h3>Bet Slip</h3>
        <span>{selections.length}</span>
      </div>

      {selections.length === 0 ? (
        <p className="empty-slip">Select odds to build your bet slip.</p>
      ) : (
        <div className="slip-list">
          {selections.map((item, index) => (
            <div className="slip-item" key={`${item.match}-${item.market}-${index}`}>
              <strong>{item.match}</strong>
              <span>
                {item.market} @ {item.odd}
              </span>
            </div>
          ))}
        </div>
      )}

      <label className="stake-box">
        Stake
        <input
          type="number"
          min="0"
          placeholder="0.00"
          value={stake}
          onChange={(event) => setStake(event.target.value)}
        />
      </label>

      <div className="slip-summary">
        <div>
          <span>Total Odds</span>
          <strong>{totalOdds ? totalOdds.toFixed(2) : "-"}</strong>
        </div>
        <div>
          <span>Est. Payout</span>
          <strong>${payout.toFixed(2)}</strong>
        </div>
      </div>

      <button className="clear-slip" type="button" onClick={onClear}>
        Clear
      </button>
    </aside>
  );
}