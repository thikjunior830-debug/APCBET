import mongoose from "mongoose";

const paymentMethodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["bank", "qr", "cash_agent", "manual"], default: "manual" },
    currency: { type: String, default: "USD" },
    status: { type: String, enum: ["active", "disabled"], default: "active" },
    instructions: String,
    config: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default mongoose.model("PaymentMethod", paymentMethodSchema);
