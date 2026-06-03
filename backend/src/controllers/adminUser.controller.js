import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import AuditLog from "../models/AuditLog.js";
import User from "../models/User.js";
import WalletTransaction from "../models/WalletTransaction.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const adjustmentTypes = new Set(["deposit", "withdraw", "bonus", "refund", "adjustment"]);

export const adminCreateUserAccount = asyncHandler(async (req, res) => {
  const username = normalize(req.body.username);
  const phone = normalize(req.body.phone);
  const email = optionalEmail(req.body.email);
  const password = String(req.body.password || "");
  const repeatPassword = String(req.body.repeatPassword || "");

  if (!username) throw Object.assign(new Error("Username is required"), { status: 400 });
  if (!phone) throw Object.assign(new Error("Phone is required"), { status: 400 });
  if (!password) throw Object.assign(new Error("Password is required"), { status: 400 });
  if (!repeatPassword) throw Object.assign(new Error("Repeat password is required"), { status: 400 });
  if (password.length < 6) throw Object.assign(new Error("Password must be at least 6 characters"), { status: 400 });
  if (password !== repeatPassword) throw Object.assign(new Error("Passwords do not match"), { status: 400 });

  if (await User.exists({ username })) throw Object.assign(new Error("Username already exists"), { status: 409 });
  if (await User.exists({ phone })) throw Object.assign(new Error("Phone already exists"), { status: 409 });
  if (email && (await User.exists({ email }))) throw Object.assign(new Error("Email already exists"), { status: 409 });

  const passwordHash = await bcrypt.hash(password, 12);

  const userPayload = {
    username,
    phone,
    passwordHash,
    balance: 0,
    bonusBalance: 0,
    lockedBalance: 0,
    role: "user",
    status: "active",
    kycStatus: "not_started",
    riskLevel: "low",
    wallet: {
      balance: 0,
      lockedBalance: 0,
      currency: "USD",
    },
  };

  if (email) userPayload.email = email;

  const user = await User.create(userPayload);

  await AuditLog.create({
    actorType: "admin",
    actorId: req.admin._id,
    adminId: req.admin._id,
    action: "ADMIN_CREATE_USER_ACCOUNT",
    entityType: "User",
    entityId: user._id,
    targetType: "User",
    targetId: user._id,
    note: `Admin created user account for ${username}`,
    after: safeUser(user),
    requestId: req.context?.requestId,
    ipAddress: req.context?.ipAddress,
    userAgent: req.context?.userAgent,
  });

  return res.status(201).json({
    success: true,
    message: "User account created successfully",
    user: safeUser(user),
  });
});

export const adminAdjustUserWallet = asyncHandler(async (req, res) => {
  const userId = req.params.id;
  const direction = normalize(req.body.direction);
  const type = normalize(req.body.type);
  const amount = Number(req.body.amount);
  const note = normalize(req.body.note);

  if (!["credit", "debit"].includes(direction)) {
    throw Object.assign(new Error("Direction must be credit or debit"), { status: 400 });
  }
  if (!adjustmentTypes.has(type)) {
    throw Object.assign(new Error("Invalid wallet adjustment type"), { status: 400 });
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    throw Object.assign(new Error("Amount must be greater than 0"), { status: 400 });
  }
  if (!note) throw Object.assign(new Error("Note is required"), { status: 400 });

  const user = await User.findById(userId);
  if (!user) throw Object.assign(new Error("User not found"), { status: 404 });

  const balanceBefore = Number(user.balance ?? user.wallet?.balance ?? 0);
  if (direction === "debit" && balanceBefore < amount) {
    throw Object.assign(new Error("Insufficient wallet balance"), { status: 400 });
  }

  const balanceAfter = Number((direction === "credit" ? balanceBefore + amount : balanceBefore - amount).toFixed(2));
  const referenceId = new mongoose.Types.ObjectId();

  user.balance = balanceAfter;
  if (!user.wallet) {
    user.wallet = { balance: 0, lockedBalance: 0, currency: "USD" };
  }
  user.wallet.balance = balanceAfter;
  await user.save();

  const transaction = await WalletTransaction.create({
    userId: user._id,
    type,
    direction,
    amount,
    balanceBefore,
    balanceAfter,
    status: "completed",
    referenceId,
    referenceType: "admin_wallet_adjustment",
    note,
    createdBy: req.admin._id,
    createdByAdminId: req.admin._id,
  });

  await AuditLog.create({
    actorType: "admin",
    actorId: req.admin._id,
    adminId: req.admin._id,
    action: "USER_WALLET_ADJUSTMENT",
    entityType: "User",
    entityId: user._id,
    targetType: "User",
    targetId: user._id,
    before: { balance: balanceBefore },
    after: { balance: balanceAfter },
    note,
    requestId: req.context?.requestId,
    ipAddress: req.context?.ipAddress,
    userAgent: req.context?.userAgent,
  });

  return res.json({
    success: true,
    message: "Wallet adjusted successfully",
    user: safeUser(user),
    transaction,
  });
});

export const adminResetUserPassword = asyncHandler(async (req, res) => {
  const userId = req.params.id;
  const note = normalize(req.body.note);
  const requestedPassword = String(req.body.newPassword || "");
  const repeatPassword = String(req.body.repeatPassword || "");

  if (!note) throw Object.assign(new Error("Note is required"), { status: 400 });
  if (!requestedPassword) throw Object.assign(new Error("New password is required"), { status: 400 });
  if (!repeatPassword) throw Object.assign(new Error("Repeat password is required"), { status: 400 });
  if (requestedPassword.length < 6) {
    throw Object.assign(new Error("New password must be at least 6 characters"), { status: 400 });
  }
  if (requestedPassword !== repeatPassword) throw Object.assign(new Error("Passwords do not match"), { status: 400 });

  const user = await User.findById(userId);
  if (!user) throw Object.assign(new Error("User not found"), { status: 404 });

  user.passwordHash = await bcrypt.hash(requestedPassword, 12);
  user.mustChangePassword = true;
  user.passwordResetAt = new Date();
  await user.save();

  await AuditLog.create({
    actorType: "admin",
    actorId: req.admin._id,
    adminId: req.admin._id,
    action: "ADMIN_RESET_USER_PASSWORD",
    entityType: "User",
    entityId: user._id,
    targetType: "User",
    targetId: user._id,
    note,
    requestId: req.context?.requestId,
    ipAddress: req.context?.ipAddress,
    userAgent: req.context?.userAgent,
  });

  return res.json({
    success: true,
    message: "Password reset successfully",
    user: {
      id: user._id,
      username: user.username,
      phone: user.phone,
      status: user.status,
    },
  });
});

function normalize(value) {
  return String(value || "").trim();
}

function optionalEmail(value) {
  const email = normalize(value).toLowerCase();
  return email || undefined;
}

function safeUser(user) {
  return {
    id: user._id,
    username: user.username,
    phone: user.phone,
    email: user.email,
    balance: user.wallet?.balance ?? user.balance ?? 0,
    status: user.status,
    createdAt: user.createdAt,
  };
}
