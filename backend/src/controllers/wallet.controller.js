import WalletTransaction from "../models/WalletTransaction.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const myWallet = asyncHandler(async (req, res) => {
  const transactions = await WalletTransaction.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(25);
  return ok(res, { wallet: req.user.wallet, transactions });
});
