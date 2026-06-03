import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function requireUser(req, _res, next) {
  try {
    const token = readBearer(req);
    if (!token) return next(Object.assign(new Error("Authentication required"), { status: 401 }));

    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev-user-secret");
    const user = await User.findById(payload.sub);
    if (!user) return next(Object.assign(new Error("User not found"), { status: 401 }));

    req.user = user;
    next();
  } catch {
    next(Object.assign(new Error("Invalid user token"), { status: 401 }));
  }
}

function readBearer(req) {
  const header = req.get("authorization") || "";
  return header.startsWith("Bearer ") ? header.slice(7) : null;
}
