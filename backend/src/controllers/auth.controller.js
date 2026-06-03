import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { created, ok } from "../utils/apiResponse.js";

export const register = asyncHandler(async (req, res) => {
  const username = normalize(req.body.username);
  const phone = normalize(req.body.phone);
  const email = optionalEmail(req.body.email);
  const password = req.body.password;

  if (!username) throw Object.assign(new Error("Username is required"), { status: 400 });
  if (!phone) throw Object.assign(new Error("Phone is required"), { status: 400 });
  if (!password) throw Object.assign(new Error("Password is required"), { status: 400 });

  if (await User.exists({ username })) throw Object.assign(new Error("Username already exists"), { status: 409 });
  if (await User.exists({ phone })) throw Object.assign(new Error("Phone already exists"), { status: 409 });
  if (email && (await User.exists({ email }))) throw Object.assign(new Error("Email already exists"), { status: 409 });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ username, phone, email, passwordHash });
  return created(res, { user: publicUser(user), token: signUser(user) }, "Registered");
});

export const login = asyncHandler(async (req, res) => {
  const username = normalize(req.body.username);
  const password = req.body.password;

  if (!username) throw Object.assign(new Error("Username is required"), { status: 400 });
  if (!password) throw Object.assign(new Error("Password is required"), { status: 400 });

  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    throw Object.assign(new Error("Invalid credentials"), { status: 401 });
  }
  if (user.status !== "active") {
    throw Object.assign(new Error("Account is not active"), { status: 403 });
  }

  user.lastLoginAt = new Date();
  await user.save();
  return ok(res, { user: publicUser(user), token: signUser(user) }, "Logged in");
});

export const me = asyncHandler(async (req, res) => {
  return ok(res, { user: publicUser(req.user) });
});

function normalize(value) {
  return String(value || "").trim();
}

function optionalEmail(value) {
  const email = normalize(value).toLowerCase();
  return email || undefined;
}

function signUser(user) {
  return jwt.sign({ sub: user._id, role: "player" }, process.env.JWT_SECRET || "dev-user-secret", { expiresIn: "7d" });
}

function publicUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    phone: user.phone,
    balance: user.wallet?.balance ?? user.balance ?? 0,
    bonusBalance: user.bonusBalance ?? 0,
    status: user.status,
    wallet: user.wallet,
    kycStatus: user.kycStatus,
  };
}
