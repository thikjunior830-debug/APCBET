import mongoose from "mongoose";

const betSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    matchId: { type: mongoose.Schema.Types.ObjectId, ref: "Match" },
    providerId: { type: String, index: true },
    providerBetId: String,
    dataSource: { type: String, enum: ["provider", "manual", "mock"], default: "provider" },
    matchName: { type: String, required: true },
    marketKey: { type: String, required: true },
    selectionKey: { type: String, required: true },
    selectionLabel: { type: String, required: true },
    odds: { type: Number, required: true, min: 1 },
    stake: { type: Number, required: true, min: 0 },
    possibleWin: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "won", "lost", "void", "refunded", "cancelled"],
      default: "pending",
    },
    settledAt: Date,
    settlementReason: String,
    providerTransactionId: String,
  },
  { timestamps: true }
);

export default mongoose.model("Bet", betSchema);
