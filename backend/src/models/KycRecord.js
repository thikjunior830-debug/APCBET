import mongoose from "mongoose";

const kycRecordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    documentType: { type: String, enum: ["national_id", "passport", "driver_license", "other"], default: "national_id" },
    documentNumberMasked: String,
    frontImageUrl: String,
    backImageUrl: String,
    selfieImageUrl: String,
    reviewedByAdminId: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    reviewedAt: Date,
    rejectionReason: String,
    complianceNotes: String,
  },
  { timestamps: true }
);

export default mongoose.model("KycRecord", kycRecordSchema);
