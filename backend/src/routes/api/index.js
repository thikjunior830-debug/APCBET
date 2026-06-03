import { Router } from "express";
import { login, me, register } from "../../controllers/auth.controller.js";
import { createBet, placeProviderBetController } from "../../controllers/bet.controller.js";
import { health } from "../../controllers/health.controller.js";
import { createDeposit, createWithdraw } from "../../controllers/payment.controller.js";
import {
  launchGame,
  providerGames,
  providerLeagues,
  providerMatches,
  providerOdds,
  providers,
  providerSports,
  providerStatus,
  providerWebhook,
} from "../../controllers/provider.controller.js";
import { myWallet } from "../../controllers/wallet.controller.js";
import { myBalance } from "../../controllers/user.controller.js";
import { requireUser } from "../../middleware/auth.js";
import Match from "../../models/Match.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ok } from "../../utils/apiResponse.js";

const router = Router();

router.get("/health", health);
router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/auth/me", requireUser, me);

router.get(
  "/matches",
  asyncHandler(async (_req, res) => {
    const matches = await Match.find({ status: { $in: ["scheduled", "live"] } }).sort({ startsAt: 1 }).limit(100);
    return ok(res, { matches });
  })
);

router.get("/wallet", requireUser, myWallet);
router.post("/wallet/deposit", requireUser, createDeposit);
router.get("/users/balance", requireUser, myBalance);
router.post("/bets", requireUser, createBet);
router.post("/bets/place", requireUser, placeProviderBetController);
router.post("/deposits", requireUser, createDeposit);
router.post("/withdraws", requireUser, createWithdraw);
router.get("/providers", providers);
router.get("/providers/:provider/status", providerStatus);
router.get("/providers/:provider/sports", providerSports);
router.get("/providers/:provider/leagues", providerLeagues);
router.get("/providers/:provider/odds/:matchId", providerOdds);
router.get("/matches/provider/:provider", providerMatches);
router.get("/providers/:provider/games", providerGames);
router.post("/providers/:provider/launch-game", launchGame);
router.post("/webhooks/provider/:provider", providerWebhook);

export default router;
