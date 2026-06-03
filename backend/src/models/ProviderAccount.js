import mongoose from "mongoose";

const providerAccountSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    provider: { type: String, required: true },
    providerUserId: String,
    status: { type: String, enum: ["pending", "active", "suspended", "closed"], default: "pending" },
    currency: { type: String, default: "USD" },
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

providerAccountSchema.index({ userId: 1, provider: 1 }, { unique: true });

export default mongoose.model("ProviderAccount", providerAccountSchema);
