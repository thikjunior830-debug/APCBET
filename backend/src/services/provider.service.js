import ProviderAccount from "../models/ProviderAccount.js";
import ProviderTransaction from "../models/ProviderTransaction.js";
import Bet from "../models/Bet.js";
import { getProvider, getProviderStatuses, PROVIDER_IDS, SPORTS_PROVIDER_IDS } from "../providers/index.js";
import { writeAuditLog } from "./audit.service.js";
import { creditWallet, debitWallet } from "./wallet.service.js";

export async function createProviderAccountPlaceholder({ userId, provider }) {
  return ProviderAccount.create({
    userId,
    provider,
    status: "pending",
    metadata: { complianceNote: "Real provider connection not configured yet." },
  });
}

export async function recordProviderTransactionPlaceholder(payload) {
  return ProviderTransaction.create({
    ...payload,
    status: "pending",
    rawPayload: {
      complianceNote: "Placeholder transaction only. No real provider call was made.",
      payload,
    },
  });
}

export async function listProviderStatuses() {
  const statuses = await getProviderStatuses();
  const totals = await Promise.all(
    statuses.map(async (status) => {
      const [totalBets, transactions] = await Promise.all([
        Bet.countDocuments({ providerId: status.providerId }),
        ProviderTransaction.find({ provider: status.providerId }).limit(200),
      ]);

      const totalWinLoss = transactions.reduce((sum, transaction) => sum + Number(transaction.amount || 0), 0);
      return {
        ...status,
        totalBets,
        totalWinLoss,
      };
    })
  );

  return totals;
}

export function listProviders() {
  return PROVIDER_IDS.map((providerId) => ({
    providerId,
    type: SPORTS_PROVIDER_IDS.includes(providerId) ? "sportsbook" : "game",
    mode: process.env.PROVIDER_MODE || "mock",
  }));
}

export async function getProviderStatus(providerId) {
  const provider = getProvider(providerId);
  const status = await provider.getStatus();
  const [totalBets, transactions] = await Promise.all([
    Bet.countDocuments({ providerId }),
    ProviderTransaction.find({ provider: providerId }).limit(200),
  ]);
  return {
    ...status,
    totalBets,
    totalWinLoss: transactions.reduce((sum, transaction) => sum + Number(transaction.amount || 0), 0),
  };
}

export async function getProviderMatches({ providerId, filters = {} }) {
  const provider = getProvider(providerId);
  return provider.getMatches(providerId, filters);
}

export async function getProviderSports({ providerId }) {
  const provider = getProvider(providerId);
  return provider.getSports(providerId);
}

export async function getProviderLeagues({ providerId, filters = {} }) {
  const provider = getProvider(providerId);
  return provider.getLeagues(providerId, filters);
}

export async function getProviderOdds({ providerId, matchId }) {
  const provider = getProvider(providerId);
  return provider.getOdds(providerId, matchId);
}

export async function getProviderGames({ providerId, category }) {
  const provider = getProvider(providerId);
  return provider.getGameList(providerId, category);
}

export async function launchProviderGame({ providerId, userId, gameId }) {
  const provider = getProvider(providerId);
  const launch = await provider.launchGame(providerId, userId, gameId);

  await writeAuditLog({
    actorType: userId ? "user" : "system",
    actorId: userId,
    action: "provider_launch_game",
    entityType: "ProviderTransaction",
    after: launch,
  });

  return launch;
}

export async function placeProviderBet({ userId, providerId, payload }) {
  const provider = getProvider(providerId);
  const stake = Number(payload.stake || 0);
  if (!stake || stake <= 0) throw Object.assign(new Error("Stake must be greater than zero"), { status: 400 });

  const providerResult = await provider.placeBet(providerId, payload);

  const bet = await Bet.create({
    userId,
    providerId,
    providerBetId: providerResult.providerBetId,
    dataSource: providerResult.source === "development mock" ? "mock" : "provider",
    matchName: payload.matchName || payload.match || payload.matchId || "Provider Match",
    marketKey: payload.marketKey || "main",
    selectionKey: payload.selectionKey || payload.selection || "selection",
    selectionLabel: payload.selectionLabel || payload.selection || "Selection",
    odds: Number(payload.odds || 1),
    stake,
    possibleWin: Number((stake * Number(payload.odds || 1)).toFixed(2)),
    status: "pending",
  });

  await debitWallet({
    userId,
    amount: stake,
    type: "bet_stake",
    referenceType: "Bet",
    referenceId: bet._id,
    note: `Provider bet stake debited by backend for ${providerId}`,
  });

  await ProviderTransaction.create({
    userId,
    provider: providerId,
    providerReference: providerResult.providerBetId,
    type: "bet",
    amount: -stake,
    status: "pending",
    rawPayload: {
      source: providerResult.source,
      request: payload,
      response: providerResult,
    },
  });

  await writeAuditLog({
    actorType: "user",
    actorId: userId,
    action: "provider_place_bet",
    entityType: "Bet",
    entityId: bet._id,
    after: { providerId, providerBetId: providerResult.providerBetId },
  });

  return { bet, providerResult };
}

export async function handleProviderWebhook({ providerId, payload }) {
  const provider = getProvider(providerId);
  const result = await provider.handleWebhook(providerId, payload);

  let providerTransaction = null;
  if (payload?.userId && payload?.amount !== undefined) {
    const amount = Number(payload.amount || 0);
    const allowedTypes = new Set(["transfer_in", "transfer_out", "bet", "win", "refund", "rollback"]);
    const transactionType = allowedTypes.has(payload.type) ? payload.type : amount >= 0 ? "win" : "bet";
    providerTransaction = await ProviderTransaction.create({
      userId: payload.userId,
      provider: providerId,
      providerReference: payload.providerReference || payload.providerBetId,
      type: transactionType,
      amount,
      status: "completed",
      rawPayload: payload,
    });

    if (amount > 0) {
      await creditWallet({
        userId: payload.userId,
        amount,
        type: transactionType === "refund" ? "refund" : "provider_credit",
        referenceType: "ProviderTransaction",
        referenceId: providerTransaction._id,
        note: `Provider webhook credit from ${providerId}`,
      });
    }

    if (amount < 0) {
      await debitWallet({
        userId: payload.userId,
        amount: Math.abs(amount),
        type: "provider_debit",
        referenceType: "ProviderTransaction",
        referenceId: providerTransaction._id,
        note: `Provider webhook debit from ${providerId}`,
      });
    }
  }

  await writeAuditLog({
    actorType: "system",
    action: "provider_webhook",
    entityType: "ProviderTransaction",
    entityId: providerTransaction?._id,
    after: { result, providerTransaction },
  });

  return result;
}

export async function getProviderTransactions({ providerId, filters = {} }) {
  const provider = getProvider(providerId);
  const result = await provider.getProviderTransactions(providerId, filters);

  await writeAuditLog({
    actorType: "system",
    action: "provider_get_transactions",
    entityType: "ProviderTransaction",
    after: result,
  });

  return result;
}

export async function listProviderTransactions(filters = {}) {
  const query = {};
  if (filters.provider) query.provider = filters.provider;
  return ProviderTransaction.find(query).sort({ createdAt: -1 }).limit(Math.min(Number(filters.limit || 100), 200));
}
