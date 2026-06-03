# APC BET Backend

Node.js + Express + MongoDB + Mongoose backend for APC BET.

- Public API base: `/api`
- Admin API base: `/api/admin`
- Port: `5000`

The backend is the only layer allowed to mutate balances, bet settlement, deposits, withdraws, refunds, provider ledgers, risk flags, and audit logs. Frontend and admin clients must call backend APIs and never calculate or persist wallet mutations directly.

Payment and betting-provider integrations are intentionally placeholders until real provider contracts and compliance rules are approved.
