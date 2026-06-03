import RiskFlag from "../models/RiskFlag.js";

export async function flagRisk({ userId, betId, type, severity = "medium", reason }) {
  return RiskFlag.create({ userId, betId, type, severity, reason });
}
