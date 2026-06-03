export default class BaseProvider {
  constructor(providerId, config = {}) {
    this.providerId = providerId;
    this.config = config;
  }

  notImplemented(method) {
    throw Object.assign(new Error(`${this.providerId}.${method} provider adapter is not implemented`), { status: 501 });
  }

  getSports(_providerId) {
    return this.notImplemented("getSports");
  }

  getLeagues(_providerId, _filters = {}) {
    return this.notImplemented("getLeagues");
  }

  getMatches(_providerId, _filters = {}) {
    return this.notImplemented("getMatches");
  }

  getOdds(_providerId, _matchId) {
    return this.notImplemented("getOdds");
  }

  placeBet(_providerId, _payload) {
    return this.notImplemented("placeBet");
  }

  getBetStatus(_providerId, _providerBetId) {
    return this.notImplemented("getBetStatus");
  }

  getGameList(_providerId, _category) {
    return this.notImplemented("getGameList");
  }

  launchGame(_providerId, _userId, _gameId) {
    return this.notImplemented("launchGame");
  }

  handleWebhook(_providerId, _payload) {
    return this.notImplemented("handleWebhook");
  }

  getProviderTransactions(_providerId, _filters = {}) {
    return this.notImplemented("getProviderTransactions");
  }

  async getStatus() {
    return {
      providerId: this.providerId,
      mode: "production-placeholder",
      apiHealth: "not_configured",
      lastSyncAt: null,
    };
  }
}
