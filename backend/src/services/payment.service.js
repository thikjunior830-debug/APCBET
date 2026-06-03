import Deposit from "../models/Deposit.js";
import AuditLog from "../models/AuditLog.js";
import Withdraw from "../models/Withdraw.js";
import { creditWallet, debitWallet } from "./wallet.service.js";

export async function requestDeposit({ userId, paymentMethodId, method, amount, proofUrl, note }) {
  const depositAmount = Number(amount);
  if (!Number.isFinite(depositAmount) || depositAmount <= 0) {
    throw Object.assign(new Error("Deposit amount must be greater than 0"), { status: 400 });
  }

  return Deposit.create({
    userId,
    paymentMethodId: paymentMethodId || undefined,
    method,
    amount: depositAmount,
    proofUrl,
    note,
    status: "pending",
  });
}

export async function approveDeposit({ depositId, adminId, note, requestContext }) {
  const deposit = await Deposit.findById(depositId);
  if (!deposit) throw Object.assign(new Error("Deposit not found"), { status: 404 });
  if (deposit.status !== "pending") throw Object.assign(new Error("Deposit already reviewed"), { status: 400 });

  deposit.status = "approved";
  deposit.reviewedByAdminId = adminId;
  deposit.reviewedAt = new Date();
  deposit.note = note;
  await deposit.save();

  const transaction = await creditWallet({
    userId: deposit.userId,
    amount: deposit.amount,
    type: "deposit",
    referenceType: "Deposit",
    referenceId: deposit._id,
    note: note || "Deposit approved by admin",
    adminId,
  });

  await writeDepositAudit({
    adminId,
    action: "ADMIN_APPROVE_DEPOSIT",
    deposit,
    note,
    requestContext,
  });

  return { deposit, transaction };
}

export async function rejectDeposit({ depositId, adminId, note, requestContext }) {
  const deposit = await Deposit.findById(depositId);
  if (!deposit) throw Object.assign(new Error("Deposit not found"), { status: 404 });
  if (deposit.status !== "pending") throw Object.assign(new Error("Deposit already reviewed"), { status: 400 });

  deposit.status = "rejected";
  deposit.reviewedByAdminId = adminId;
  deposit.reviewedAt = new Date();
  deposit.note = note;
  await deposit.save();

  await writeDepositAudit({
    adminId,
    action: "ADMIN_REJECT_DEPOSIT",
    deposit,
    note,
    requestContext,
  });

  return deposit;
}

export async function requestWithdraw({ userId, paymentMethodId, amount, destinationAccount }) {
  const withdraw = await Withdraw.create({ userId, paymentMethodId, amount, destinationAccount, status: "pending" });
  await debitWallet({
    userId,
    amount,
    type: "withdraw",
    referenceType: "Withdraw",
    referenceId: withdraw._id,
    note: "Withdraw request locked by backend",
  });
  return withdraw;
}

async function writeDepositAudit({ adminId, action, deposit, note, requestContext }) {
  return AuditLog.create({
    actorType: "admin",
    actorId: adminId,
    adminId,
    action,
    entityType: "Deposit",
    entityId: deposit._id,
    targetType: "Deposit",
    targetId: deposit._id,
    after: {
      status: deposit.status,
      amount: deposit.amount,
      userId: deposit.userId,
    },
    note,
    requestId: requestContext?.requestId,
    ipAddress: requestContext?.ipAddress,
    userAgent: requestContext?.userAgent,
  });
}
