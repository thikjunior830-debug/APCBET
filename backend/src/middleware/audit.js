import { writeAuditLog } from "../services/audit.service.js";

export function auditAction(action) {
  return async (req, _res, next) => {
    req.auditAction = action;
    next();
  };
}

export async function writeAdminAudit(req, entityType, entityId, before, after) {
  if (!req.admin) return;
  await writeAuditLog({
    actorType: "admin",
    actorId: req.admin._id,
    action: req.auditAction || `${req.method} ${req.originalUrl}`,
    entityType,
    entityId,
    before,
    after,
    requestId: req.context?.requestId,
    ipAddress: req.context?.ipAddress,
    userAgent: req.context?.userAgent,
  });
}
