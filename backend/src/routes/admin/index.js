import { Router } from "express";
import { adminLogin, adminMe } from "../../controllers/adminAuth.controller.js";
import { adminSettleBet } from "../../controllers/bet.controller.js";
import { adminApproveDeposit, adminRejectDeposit } from "../../controllers/payment.controller.js";
import { adminReportSummary } from "../../controllers/report.controller.js";
import { adminProviderStatuses, adminProviderTransactions, adminSyncProvider } from "../../controllers/provider.controller.js";
import { adminAdjustUserWallet, adminCreateUserAccount, adminResetUserPassword } from "../../controllers/adminUser.controller.js";
import { create, detail, list, update } from "../../controllers/adminCrud.controller.js";
import { requireAdmin } from "../../middleware/adminAuth.js";
import { auditAction } from "../../middleware/audit.js";

const router = Router();

router.post("/auth/login", adminLogin);
router.get("/auth/me", requireAdmin, adminMe);

router.use(requireAdmin);

router.post("/users/create-account", adminCreateUserAccount);
router.post("/users/:id/wallet-adjustment", adminAdjustUserWallet);
router.post("/users/:id/reset-password", adminResetUserPassword);

wireResource(router, "users");
wireResource(router, "admins");
wireResource(router, "matches");
wireResource(router, "bets");
wireResource(router, "deposits");
wireResource(router, "withdraws");
wireResource(router, "walletTransactions");
wireResource(router, "paymentMethods");
wireResource(router, "providerAccounts");
wireResource(router, "providerTransactions");
wireResource(router, "kyc");
wireResource(router, "riskFlags");
wireResource(router, "auditLogs");
wireResource(router, "adminSessions");

router.get("/reports/summary", adminReportSummary);
router.get("/providers", adminProviderStatuses);
router.get("/providers/status", adminProviderStatuses);
router.get("/provider-transactions", adminProviderTransactions);
router.post("/providers/:provider/sync", auditAction("sync_provider_transactions"), adminSyncProvider);
router.post("/bets/:id/settle", auditAction("settle_bet"), adminSettleBet);
router.put("/deposits/:id/approve", adminApproveDeposit);
router.put("/deposits/:id/reject", adminRejectDeposit);
router.post("/deposits/:id/approve", auditAction("approve_deposit"), adminApproveDeposit);

function wireResource(routerInstance, resource) {
  routerInstance.get(`/${resource}`, list(resource));
  routerInstance.post(`/${resource}`, auditAction(`create_${resource}`), create(resource));
  routerInstance.get(`/${resource}/:id`, detail(resource));
  routerInstance.patch(`/${resource}/:id`, auditAction(`update_${resource}`), update(resource));
}

export default router;
