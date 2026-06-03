import { approveDeposit, rejectDeposit, requestDeposit, requestWithdraw } from "../services/payment.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { created, ok } from "../utils/apiResponse.js";

export const createDeposit = asyncHandler(async (req, res) => {
  const deposit = await requestDeposit({ userId: req.user._id, ...req.body });
  return created(res, { deposit }, "Deposit requested");
});

export const createWithdraw = asyncHandler(async (req, res) => {
  const withdraw = await requestWithdraw({ userId: req.user._id, ...req.body });
  return created(res, { withdraw }, "Withdraw requested");
});

export const adminApproveDeposit = asyncHandler(async (req, res) => {
  const result = await approveDeposit({
    depositId: req.params.id,
    adminId: req.admin._id,
    note: req.body.note,
    requestContext: req.context,
  });
  return ok(res, result, "Deposit approved");
});

export const adminRejectDeposit = asyncHandler(async (req, res) => {
  const deposit = await rejectDeposit({
    depositId: req.params.id,
    adminId: req.admin._id,
    note: req.body.note,
    requestContext: req.context,
  });
  return ok(res, { deposit }, "Deposit rejected");
});
