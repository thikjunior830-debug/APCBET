import User from "../models/User.js";
import WalletTransaction from "../models/WalletTransaction.js";

export async function creditWallet({ userId, amount, type, referenceType, referenceId, note, adminId }) {
  if (amount <= 0) throw Object.assign(new Error("Credit amount must be positive"), { status: 400 });

  const user = await User.findById(userId);
  if (!user) throw Object.assign(new Error("User not found"), { status: 404 });

  if (!user.wallet) {
    user.wallet = { balance: 0, lockedBalance: 0, currency: "USD" };
  }

  const before = Number(user.wallet.balance ?? user.balance ?? 0);
  const after = Number((before + amount).toFixed(2));
  user.wallet.balance = after;
  user.balance = after;
  await user.save();

  return WalletTransaction.create({
    userId,
    type,
    direction: "credit",
    amount,
    balanceBefore: before,
    balanceAfter: after,
    referenceType,
    referenceId,
    note,
    createdByAdminId: adminId,
  });
}

export async function debitWallet({ userId, amount, type, referenceType, referenceId, note, adminId }) {
  if (amount <= 0) throw Object.assign(new Error("Debit amount must be positive"), { status: 400 });

  const user = await User.findById(userId);
  if (!user) throw Object.assign(new Error("User not found"), { status: 404 });
  if (!user.wallet) {
    user.wallet = { balance: 0, lockedBalance: 0, currency: "USD" };
  }

  const before = Number(user.wallet.balance ?? user.balance ?? 0);
  if (before < amount) throw Object.assign(new Error("Insufficient wallet balance"), { status: 400 });

  const after = Number((before - amount).toFixed(2));
  user.wallet.balance = after;
  user.balance = after;
  await user.save();

  return WalletTransaction.create({
    userId,
    type,
    direction: "debit",
    amount,
    balanceBefore: before,
    balanceAfter: after,
    referenceType,
    referenceId,
    note,
    createdByAdminId: adminId,
  });
}
