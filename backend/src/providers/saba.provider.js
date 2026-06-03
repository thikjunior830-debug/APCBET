import BaseProvider from "./baseProvider.js";

export default class SabaProvider extends BaseProvider {
  constructor() {
    super("saba", {
      apiUrl: process.env.SABA_API_URL,
      agentId: process.env.SABA_AGENT_ID,
      secretKey: process.env.SABA_SECRET_KEY,
    });
  }
}
