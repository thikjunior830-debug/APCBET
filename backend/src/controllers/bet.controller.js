import { placeBet } from "../services/betting.service.js";
import { settleBet } from "../services/settlement.service.js";
import { placeProviderBet } from "../services/provider.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { created, ok } from "../utils/apiResponse.js";

export const createBet = asyncHandler(async (req, res) => {
  const bet = await placeBet({ userId: req.user._id, ...req.body });
  return created(res, { bet }, "Bet placed");
});

export const placeProviderBetController = asyncHandler(async (req, res) => {
  const result = await placeProviderBet({
    userId: req.user._id,
    providerId: req.body.providerId || req.body.provider,
    payload: req.body,
  });
  return created(res, result, "Provider bet placed");
});

export const adminSettleBet = asyncHandler(async (req, res) => {
  const bet = await settleBet({ betId: req.params.id, adminId: req.admin._id, ...req.body });
  return ok(res, { bet }, "Bet settled");
});
