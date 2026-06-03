import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const myBalance = asyncHandler(async (req, res) => {
  const balance = req.user.wallet?.balance ?? req.user.balance ?? 0;
  const bonusBalance = req.user.bonusBalance ?? 0;

  return ok(res, {
    balance,
    bonusBalance,
    currency: req.user.wallet?.currency || "USD",
  });
});
