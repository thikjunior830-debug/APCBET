import crypto from "node:crypto";

export function requestContext(req, _res, next) {
  req.context = {
    requestId: req.headers["x-request-id"] || crypto.randomUUID(),
    ipAddress: req.ip,
    userAgent: req.get("user-agent") || "unknown",
  };
  next();
}
