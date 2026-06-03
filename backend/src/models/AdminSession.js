import mongoose from "mongoose";

const adminSessionSchema = new mongoose.Schema(
  {
    adminId: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true, index: true },
    tokenId: { type: String, required: true, unique: true },
    ipAddress: String,
    userAgent: String,
    expiresAt: { type: Date, required: true },
    revokedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("AdminSession", adminSessionSchema);
