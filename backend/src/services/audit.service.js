import AuditLog from "../models/AuditLog.js";

export async function writeAuditLog(entry) {
  return AuditLog.create({
    actorType: entry.actorType || "system",
    actorId: entry.actorId,
    action: entry.action,
    entityType: entry.entityType,
    entityId: entry.entityId,
    before: entry.before,
    after: entry.after,
    requestId: entry.requestId,
    ipAddress: entry.ipAddress,
    userAgent: entry.userAgent,
  });
}
