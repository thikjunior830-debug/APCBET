import BtiProvider from "./bti.provider.js";
import Cmd368Provider from "./cmd368.provider.js";
import FbProvider from "./fb.provider.js";
import GameProvider from "./gameProvider.provider.js";
import MockProvider from "./mockProvider.js";
import SabaProvider from "./saba.provider.js";

export const SPORTS_PROVIDER_IDS = ["fb", "saba", "bti", "cmd368"];
export const GAME_PROVIDER_ID = "gameProvider";
export const PROVIDER_IDS = [...SPORTS_PROVIDER_IDS, GAME_PROVIDER_ID];

const productionAdapters = {
  fb: new FbProvider(),
  saba: new SabaProvider(),
  bti: new BtiProvider(),
  cmd368: new Cmd368Provider(),
  gameProvider: new GameProvider(),
};

const mockAdapters = Object.fromEntries(PROVIDER_IDS.map((providerId) => [providerId, new MockProvider(providerId)]));

export function getProvider(providerId) {
  if (!PROVIDER_IDS.includes(providerId)) {
    throw Object.assign(new Error(`Unsupported provider: ${providerId}`), { status: 404 });
  }

  if ((process.env.PROVIDER_MODE || "mock") === "mock") {
    return mockAdapters[providerId];
  }

  return productionAdapters[providerId];
}

export async function getProviderStatuses() {
  return Promise.all(PROVIDER_IDS.map(async (providerId) => getProvider(providerId).getStatus()));
}
