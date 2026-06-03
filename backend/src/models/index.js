import Admin from "./Admin.js";
import AdminSession from "./AdminSession.js";
import AuditLog from "./AuditLog.js";
import Bet from "./Bet.js";
import Deposit from "./Deposit.js";
import KycRecord from "./KycRecord.js";
import Match from "./Match.js";
import PaymentMethod from "./PaymentMethod.js";
import ProviderAccount from "./ProviderAccount.js";
import ProviderTransaction from "./ProviderTransaction.js";
import RiskFlag from "./RiskFlag.js";
import User from "./User.js";
import WalletTransaction from "./WalletTransaction.js";
import Withdraw from "./Withdraw.js";

export const models = {
  admins: Admin,
  adminSessions: AdminSession,
  auditLogs: AuditLog,
  bets: Bet,
  deposits: Deposit,
  kyc: KycRecord,
  matches: Match,
  paymentMethods: PaymentMethod,
  providerAccounts: ProviderAccount,
  providerTransactions: ProviderTransaction,
  riskFlags: RiskFlag,
  users: User,
  walletTransactions: WalletTransaction,
  withdraws: Withdraw,
};

export {
  Admin,
  AdminSession,
  AuditLog,
  Bet,
  Deposit,
  KycRecord,
  Match,
  PaymentMethod,
  ProviderAccount,
  ProviderTransaction,
  RiskFlag,
  User,
  WalletTransaction,
  Withdraw,
};
