import {
  getProviderLeagues,
  getProviderGames,
  getProviderMatches,
  getProviderOdds,
  getProviderSports,
  getProviderStatus,
  getProviderTransactions,
  handleProviderWebhook,
  launchProviderGame,
  listProviders,
  listProviderTransactions,
  listProviderStatuses,
} from "../services/provider.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const providerMatches = asyncHandler(async (req, res) => {
  const matches = await getProviderMatches({ providerId: req.params.provider, filters: req.query });
  return ok(res, { providerId: req.params.provider, matches });
});

export const providers = asyncHandler(async (_req, res) => {
  return ok(res, { providers: listProviders() });
});

export const providerStatus = asyncHandler(async (req, res) => {
  const status = await getProviderStatus(req.params.provider);
  return ok(res, { status });
});

export const providerSports = asyncHandler(async (req, res) => {
  const sports = await getProviderSports({ providerId: req.params.provider });
  return ok(res, { providerId: req.params.provider, sports });
});

export const providerLeagues = asyncHandler(async (req, res) => {
  const leagues = await getProviderLeagues({ providerId: req.params.provider, filters: req.query });
  return ok(res, { providerId: req.params.provider, leagues });
});

export const providerOdds = asyncHandler(async (req, res) => {
  const odds = await getProviderOdds({ providerId: req.params.provider, matchId: req.params.matchId });
  return ok(res, { providerId: req.params.provider, odds });
});

export const providerGames = asyncHandler(async (req, res) => {
  const games = await getProviderGames({ providerId: req.params.provider, category: req.query.category });
  return ok(res, { providerId: req.params.provider, games });
});

export const launchGame = asyncHandler(async (req, res) => {
  const launch = await launchProviderGame({
    providerId: req.params.provider,
    userId: req.user?._id || req.body.userId,
    gameId: req.body.gameId,
  });
  return ok(res, { launch }, "Provider game launch created");
});

export const providerWebhook = asyncHandler(async (req, res) => {
  const result = await handleProviderWebhook({ providerId: req.params.provider, payload: req.body });
  return ok(res, { result }, "Provider webhook accepted");
});

export const adminProviderStatuses = asyncHandler(async (_req, res) => {
  const providers = await listProviderStatuses();
  return ok(res, { providers });
});

export const adminSyncProvider = asyncHandler(async (req, res) => {
  const result = await getProviderTransactions({ providerId: req.params.provider, filters: req.body || {} });
  return ok(res, { result }, "Provider sync complete");
});

export const adminProviderTransactions = asyncHandler(async (req, res) => {
  const items = await listProviderTransactions(req.query);
  return ok(res, { items, total: items.length });
});
