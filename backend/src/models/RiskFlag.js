import mongoose from "mongoose";

const riskFlagSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    betId: { type: mongoose.Schema.Types.ObjectId, ref: "Bet" },
    type: {
      type: String,
      enum: ["high_stake", "velocity", "kyc_required", "manual_review", "provider_mismatch", "suspicious_payment"],
      required: true,
    },
    severity: { type: String, enum: ["low", "medium", "high", "critical"], default: "medium" },
    status: { type: String, enum: ["open", "reviewing", "resolved", "dismissed"], default: "open" },
    reason: { type: String, required: true },
    reviewedByAdminId: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    resolvedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("RiskFlag", riskFlagSchema);
