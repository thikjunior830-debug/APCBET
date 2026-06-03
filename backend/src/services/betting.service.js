import Bet from "../models/Bet.js";
import Match from "../models/Match.js";
import { debitWallet } from "./wallet.service.js";

export async function placeBet({ userId, matchId, marketKey, selectionKey, stake }) {
  const match = await Match.findById(matchId);
  if (!match || !["scheduled", "live"].includes(match.status)) {
    throw Object.assign(new Error("Match is not available for betting"), { status: 400 });
  }

  const market = match.markets.find((item) => item.key === marketKey && !item.suspended);
  const selection = market?.selections.find((item) => item.key === selectionKey);
  if (!selection || selection.odds < 1) {
    throw Object.assign(new Error("Selection is not available"), { status: 400 });
  }

  const bet = await Bet.create({
    userId,
    matchId,
    matchName: `${match.homeTeam} vs ${match.awayTeam}`,
    marketKey,
    selectionKey,
    selectionLabel: selection.label,
    odds: selection.odds,
    stake,
    possibleWin: Number((stake * selection.odds).toFixed(2)),
  });

  await debitWallet({
    userId,
    amount: stake,
    type: "bet_stake",
    referenceType: "Bet",
    referenceId: bet._id,
    note: "Bet stake debited by backend",
  });

  return bet;
}
