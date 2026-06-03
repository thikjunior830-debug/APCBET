import BaseProvider from "./baseProvider.js";

export default class Cmd368Provider extends BaseProvider {
  constructor() {
    super("cmd368", {
      apiUrl: process.env.CMD368_API_URL,
      agentId: process.env.CMD368_AGENT_ID,
      secretKey: process.env.CMD368_SECRET_KEY,
    });
  }
}
