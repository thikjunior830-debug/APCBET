import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      set: (value) => {
        const email = String(value || "").trim();
        return email ? email : undefined;
      },
    },
    passwordHash: { type: String, required: true },
    balance: { type: Number, default: 0, min: 0 },
    bonusBalance: { type: Number, default: 0, min: 0 },
    lockedBalance: { type: Number, default: 0, min: 0 },
    status: {
      type: String,
      enum: ["active", "blocked", "suspended", "locked", "closed"],
      default: "active",
    },
    role: { type: String, enum: ["user", "player"], default: "player" },
    kycStatus: {
      type: String,
      enum: ["not_started", "pending", "approved", "rejected"],
      default: "not_started",
    },
    riskLevel: { type: String, enum: ["low", "medium", "high"], default: "low" },
    wallet: {
      balance: { type: Number, default: 0, min: 0 },
      lockedBalance: { type: Number, default: 0, min: 0 },
      currency: { type: String, default: "USD" },
    },
    lastLoginAt: Date,
    mustChangePassword: { type: Boolean, default: false },
    passwordResetAt: Date,
  },
  { timestamps: true }
);

userSchema.index(
  { email: 1 },
  {
    name: "email_1",
    unique: true,
    partialFilterExpression: { email: { $type: "string" } },
  }
);

export default mongoose.model("User", userSchema);
