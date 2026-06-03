import { models } from "../models/index.js";
import { writeAdminAudit } from "../middleware/audit.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { created, ok } from "../utils/apiResponse.js";

export function list(resource) {
  return asyncHandler(async (req, res) => {
    const Model = getModel(resource);
    const limit = Math.min(Number(req.query.limit || 50), 100);
    const page = Math.max(Number(req.query.page || 1), 1);
    const filter = buildListFilter(resource, req.query);
    const query = Model.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
    if (resource === "users") query.select("-passwordHash");
    if (resource === "walletTransactions") query.populate("userId", "username phone email");
    const [items, total] = await Promise.all([
      query,
      Model.countDocuments(filter),
    ]);
    if (resource === "users") {
      return res.json({
        success: true,
        ok: true,
        message: "OK",
        users: items,
        total,
        data: { items, total, page, limit },
      });
    }
    return ok(res, { items, total, page, limit });
  });
}

export function detail(resource) {
  return asyncHandler(async (req, res) => {
    const query = getModel(resource).findById(req.params.id);
    if (resource === "users") query.select("-passwordHash");
    if (resource === "walletTransactions") query.populate("userId", "username phone email");
    const item = await query;
    if (!item) throw Object.assign(new Error("Record not found"), { status: 404 });
    return ok(res, { item });
  });
}

export function create(resource) {
  return asyncHandler(async (req, res) => {
    const item = await getModel(resource).create(req.body);
    await writeAdminAudit(req, resource, item._id, null, item.toObject());
    return created(res, { item });
  });
}

export function update(resource) {
  return asyncHandler(async (req, res) => {
    const Model = getModel(resource);
    const before = await Model.findById(req.params.id);
    if (!before) throw Object.assign(new Error("Record not found"), { status: 404 });
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    await writeAdminAudit(req, resource, item._id, before.toObject(), item.toObject());
    return ok(res, { item }, "Updated");
  });
}

function getModel(resource) {
  const Model = models[resource];
  if (!Model) throw Object.assign(new Error(`Unknown admin resource: ${resource}`), { status: 404 });
  return Model;
}

function buildListFilter(resource, query) {
  const filter = {};
  const search = String(query.search || "").trim();
  const status = String(query.status || "").trim();

  if (resource === "users" && search) {
    const pattern = escapeRegExp(search);
    filter.$or = [
      { username: { $regex: pattern, $options: "i" } },
      { phone: { $regex: pattern, $options: "i" } },
      { email: { $regex: pattern, $options: "i" } },
    ];
  }

  if (status) filter.status = status;
  return filter;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
