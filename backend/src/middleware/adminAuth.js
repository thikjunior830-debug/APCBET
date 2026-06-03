import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export async function requireAdmin(req, _res, next) {
  try {
    const token = readBearer(req);
    if (!token) return next(Object.assign(new Error("Admin authentication required"), { status: 401 }));

    const payload = jwt.verify(token, process.env.ADMIN_JWT_SECRET || "dev-admin-secret");
    const admin = await Admin.findById(payload.sub);
    if (!admin || admin.status !== "active") {
      return next(Object.assign(new Error("Admin access denied"), { status: 403 }));
    }

    req.admin = admin;
    next();
  } catch {
    next(Object.assign(new Error("Invalid admin token"), { status: 401 }));
  }
}

function readBearer(req) {
  const header = req.get("authorization") || "";
  return header.startsWith("Bearer ") ? header.slice(7) : null;
}
