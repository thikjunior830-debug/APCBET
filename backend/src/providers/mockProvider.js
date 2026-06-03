import BaseProvider from "./baseProvider.js";

const mockMatches = {
  fb: [
    { matchId: "mock-fb-001", time: "12:00", league: "Development League", match: "Team A vs Team B", odds: { home: 1.8, draw: 3.2, away: 2.1 }, status: "Open" },
    { matchId: "mock-fb-002", time: "14:30", league: "Development Cup", match: "Team C vs Team D", odds: { home: 2.05, draw: 3, away: 1.9 }, status: "Open" },
  ],
  saba: [
    { matchId: "mock-saba-001", time: "16:00", league: "Seed Premier", match: "Team E vs Team F", odds: { home: 1.65, draw: 3.4, away: 2.3 }, status: "Open" },
  ],
  bti: [
    { matchId: "mock-bti-001", time: "18:00", league: "Seed Football", match: "Team G vs Team H", odds: { home: 1.95, draw: 3.1, away: 2.05 }, status: "Open" },
  ],
  cmd368: [
    { matchId: "mock-cmd368-001", time: "20:00", league: "Seed Asia", match: "Team I vs Team J", odds: { home: 2.2, draw: 3.05, away: 1.75 }, status: "Open" },
  ],
};

const mockGames = {
  fb: [],
  saba: [],
  bti: [],
  cmd368: [],
  gameProvider: [
    { gameId: "mock-casino-001", providerId: "gameProvider", category: "casino", name: "Development Casino Table" },
    { gameId: "mock-slots-001", providerId: "gameProvider", category: "slots", name: "Development Slot Game" },
    { gameId: "mock-fishing-001", providerId: "gameProvider", category: "fishing", name: "Development Fishing Game" },
    { gameId: "mock-arcade-001", providerId: "gameProvider", category: "arcade", name: "Development Arcade Game" },
    { gameId: "mock-crash-001", providerId: "gameProvider", category: "crash", name: "Development Crash Placeholder" },
    { gameId: "mock-lottery-001", providerId: "gameProvider", category: "lottery", name: "Development Lottery Placeholder" },
  ],
};

export default class MockProvider extends BaseProvider {
  async getSports(providerId = this.providerId) {
    return [
      { id: "football", providerId, name: "Football", source: "development mock" },
      { id: "basketball", providerId, name: "Basketball", source: "development mock" },
    ];
  }

  async getLeagues(providerId = this.providerId) {
    return [...new Set((mockMatches[providerId] || []).map((match) => match.league))].map((name) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      source: "development mock",
    }));
  }

  async getMatches(providerId = this.providerId) {
    return (mockMatches[providerId] || []).map((match) => ({
      ...match,
      providerId,
      source: "development mock",
    }));
  }

  async getOdds(providerId = this.providerId, matchId) {
    const match = (mockMatches[providerId] || []).find((item) => item.matchId === matchId);
    return { providerId, matchId, odds: match?.odds || null, source: "development mock" };
  }

  async placeBet(providerId = this.providerId, payload) {
    return {
      providerId,
      providerBetId: `mock-bet-${Date.now()}`,
      status: "accepted",
      source: "development mock",
      payload,
    };
  }

  async getBetStatus(providerId = this.providerId, providerBetId) {
    return { providerId, providerBetId, status: "pending", source: "development mock" };
  }

  async getGameList(providerId = this.providerId, category) {
    return (mockGames[providerId] || mockGames.gameProvider).filter((game) => !category || game.category === category).map((game) => ({
      ...game,
      source: "development mock",
    }));
  }

  async launchGame(providerId = this.providerId, userId, gameId) {
    return {
      providerId,
      userId,
      gameId,
      launchUrl: `https://mock-provider.local/${providerId}/launch/${gameId}?user=${userId || "guest"}`,
      source: "development mock",
    };
  }

  async handleWebhook(providerId = this.providerId, payload) {
    return { providerId, accepted: true, source: "development mock", payload };
  }

  async getProviderTransactions(providerId = this.providerId) {
    return [
      {
        providerId,
        providerReference: `mock-sync-${providerId}`,
        type: "sync",
        amount: 0,
        status: "reconciled",
        source: "development mock",
        syncedAt: new Date().toISOString(),
      },
    ];
  }

  async getStatus() {
    return {
      providerId: this.providerId,
      mode: "development mock",
      apiHealth: "mock_ok",
      lastSyncAt: new Date().toISOString(),
    };
  }
}
