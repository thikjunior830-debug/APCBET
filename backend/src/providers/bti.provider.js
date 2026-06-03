import BaseProvider from "./baseProvider.js";

export default class BtiProvider extends BaseProvider {
  constructor() {
    super("bti", {
      apiUrl: process.env.BTI_API_URL,
      agentId: process.env.BTI_AGENT_ID,
      secretKey: process.env.BTI_SECRET_KEY,
    });
  }
}
