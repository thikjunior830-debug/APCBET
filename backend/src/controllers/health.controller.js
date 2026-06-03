import { ok } from "../utils/apiResponse.js";

export function health(_req, res) {
  return ok(res, {
    service: "APC BET API",
    status: "healthy",
    apiBase: "/api",
    adminApiBase: "/api/admin",
  });
}
