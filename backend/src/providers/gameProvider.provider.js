import BaseProvider from "./baseProvider.js";

export default class GameProvider extends BaseProvider {
  constructor() {
    super("gameProvider", {
      apiUrl: process.env.GAME_PROVIDER_API_URL,
      agentId: process.env.GAME_PROVIDER_AGENT_ID,
      secretKey: process.env.GAME_PROVIDER_SECRET_KEY,
    });
  }
}
