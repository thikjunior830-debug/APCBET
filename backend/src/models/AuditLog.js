import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    actorType: { type: String, enum: ["system", "admin", "user"], required: true },
    actorId: mongoose.Schema.Types.ObjectId,
    action: { type: String, required: true },
    entityType: String,
    entityId: mongoose.Schema.Types.ObjectId,
    targetType: String,
    targetId: mongoose.Schema.Types.ObjectId,
    adminId: mongoose.Schema.Types.ObjectId,
    note: String,
    before: mongoose.Schema.Types.Mixed,
    after: mongoose.Schema.Types.Mixed,
    requestId: String,
    ipAddress: String,
    userAgent: String,
  },
  { timestamps: true }
);

export default mongoose.model("AuditLog", auditLogSchema);
