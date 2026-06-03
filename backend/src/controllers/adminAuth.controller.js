import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import AdminSession from "../models/AdminSession.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const adminLogin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });

  if (!admin) {
    return invalidAdminCredentials(res);
  }

  if (admin.status !== "active") {
    throw Object.assign(new Error("Admin account inactive"), { status: 401 });
  }

  if (!(await bcrypt.compare(password || "", admin.passwordHash))) {
    return invalidAdminCredentials(res);
  }

  const tokenId = crypto.randomUUID();
  const token = jwt.sign({ sub: admin._id, role: admin.role, jti: tokenId }, process.env.ADMIN_JWT_SECRET || "dev-admin-secret", {
    expiresIn: "12h",
  });

  admin.lastLoginAt = new Date();
  await admin.save();
  await AdminSession.create({
    adminId: admin._id,
    tokenId,
    ipAddress: req.context?.ipAddress,
    userAgent: req.context?.userAgent,
    expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
  });

  return res.json({
    success: true,
    token,
    admin: {
      id: admin._id,
      username: admin.username,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions || [],
      status: admin.status,
    },
  });
});

export const adminMe = asyncHandler(async (req, res) => {
  return ok(res, { admin: req.admin });
});

function invalidAdminCredentials(res) {
  return res.status(401).json({
    success: false,
    message: "Invalid admin credentials",
  });
}
