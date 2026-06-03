import mongoose from "mongoose";

const providerTransactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    providerAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "ProviderAccount" },
    provider: { type: String, required: true },
    providerReference: String,
    type: { type: String, enum: ["transfer_in", "transfer_out", "bet", "win", "refund", "rollback"], required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: { type: String, enum: ["pending", "completed", "failed", "reconciled"], default: "pending" },
    rawPayload: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default mongoose.model("ProviderTransaction", providerTransactionSchema);
