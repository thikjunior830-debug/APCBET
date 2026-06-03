import mongoose from "mongoose";

const depositSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    paymentMethodId: { type: mongoose.Schema.Types.ObjectId, ref: "PaymentMethod" },
    method: { type: String, trim: true },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD" },
    status: { type: String, enum: ["pending", "approved", "rejected", "cancelled"], default: "pending" },
    referenceCode: String,
    proofUrl: String,
    reviewedByAdminId: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    reviewedAt: Date,
    note: String,
  },
  { timestamps: true }
);

export default mongoose.model("Deposit", depositSchema);
