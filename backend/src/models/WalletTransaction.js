import mongoose from "mongoose";

const walletTransactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: {
      type: String,
      enum: ["deposit", "withdraw", "bonus", "bet_stake", "bet_win", "refund", "adjustment", "provider_debit", "provider_credit"],
      required: true,
    },
    direction: { type: String, enum: ["credit", "debit"] },
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    balanceBefore: { type: Number, required: true },
    balanceAfter: { type: Number, required: true },
    referenceType: String,
    referenceId: mongoose.Schema.Types.ObjectId,
    status: { type: String, enum: ["pending", "completed", "failed", "reversed"], default: "completed" },
    note: String,
    createdByAdminId: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  },
  { timestamps: true }
);

export default mongoose.model("WalletTransaction", walletTransactionSchema);
