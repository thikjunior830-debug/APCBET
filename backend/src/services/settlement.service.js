import Bet from "../models/Bet.js";
import { creditWallet } from "./wallet.service.js";

export async function settleBet({ betId, status, reason, adminId }) {
  const bet = await Bet.findById(betId);
  if (!bet) throw Object.assign(new Error("Bet not found"), { status: 404 });
  if (bet.status !== "pending") throw Object.assign(new Error("Bet already settled"), { status: 400 });

  bet.status = status;
  bet.settledAt = new Date();
  bet.settlementReason = reason;
  await bet.save();

  if (status === "won") {
    await creditWallet({
      userId: bet.userId,
      amount: bet.possibleWin,
      type: "bet_win",
      referenceType: "Bet",
      referenceId: bet._id,
      note: "Winning bet settled by backend",
      adminId,
    });
  }

  if (status === "void" || status === "refunded") {
    await creditWallet({
      userId: bet.userId,
      amount: bet.stake,
      type: "refund",
      referenceType: "Bet",
      referenceId: bet._id,
      note: "Bet stake refunded by backend",
      adminId,
    });
  }

  return bet;
}
