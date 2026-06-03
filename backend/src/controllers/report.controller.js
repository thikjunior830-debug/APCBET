import { Bet, Deposit, RiskFlag, User, Withdraw } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const adminReportSummary = asyncHandler(async (_req, res) => {
  const [users, bets, deposits, withdraws, openRiskFlags] = await Promise.all([
    User.countDocuments({}),
    Bet.countDocuments({}),
    Deposit.countDocuments({}),
    Withdraw.countDocuments({}),
    RiskFlag.countDocuments({ status: { $in: ["open", "reviewing"] } }),
  ]);

  return ok(res, {
    users,
    bets,
    deposits,
    withdraws,
    openRiskFlags,
    note: "Starter reporting summary. Finance/provider reconciliation reports require approved business rules.",
  });
});
