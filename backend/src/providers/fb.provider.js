import BaseProvider from "./baseProvider.js";

export default class FbProvider extends BaseProvider {
  constructor() {
    super("fb", {
      apiUrl: process.env.FB_API_URL,
      agentId: process.env.FB_AGENT_ID,
      secretKey: process.env.FB_SECRET_KEY,
    });
  }
}
