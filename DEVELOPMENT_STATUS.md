# Development status — 2026-12-01
Draft PR #1: feature/phase-2-auth. Main remains the stable website. No live deployment or production service.
## Implemented on development branch
- Public responsive website, managed menu, 44 sample dishes, reservations and events; database website editor.
- PostgreSQL authentication, owner/manager/kitchen/waiter/cashier roles, isolated invite-only demos with expiry/revocation.
- Customer account, fictional saved addresses, order history, favorites and consented private feedback; customer directory.
- QR table ordering, server-side prices, idempotency, tracking, waiter/bill calls, manual counter order entry.
- Kitchen item/order readiness, opt-in sound, elapsed time, waiter service; table floor/cleaning/status, QR regeneration, session transfer and waiter reassignment.
- Combined invoices and receipt, fictional cash/UPI/card records, coupons/tax, reservation collision checks and lifecycle.
- Stock and recipe consumption, suppliers, purchase costs, inventory history; menu bulk availability, sorting, specials.
- Database reports with custom IST date ranges, order/table/reservation/inventory breakdown, CSV. Transactional audit records for selected admin actions.
- PWA manifest/icons/offline fallback, deterministic menu assistant (not an external AI service).
- Disabled-by-default Cashfree sandbox code; provider exercise is not verified.
## December 1 additions
- Seven-day IST reservation calendar and date filtering, assigned table label, event requirements/budget, cleaning-table exclusion.
- Website editor selects hero, ambience and three gallery images from existing five illustrative photo presets; gallery visibility. No arbitrary external URL or upload.
- Persistent English/Hindi switch on homepage/menu/navigation and booking/event screens; staff/customer app and custom dish text still English. No machine translation of stored data.
- Booking retry validation with transaction-scoped token lock, conflict detection for modified request and cross-type token reuse. Private owner/manager readiness screen and deployment runbook.
## Verification
Core plus extended admin/customer integration passed at c5d3fa4: application https://github.com/shuvinexofficial143-design/indore-restro/actions/runs/45824890432 and database https://github.com/shuvinexofficial143-design/indore-restro/actions/runs/45824890524.
Application checks passed for the subsequent item-ready and transfer/report code at ce2abfd: https://github.com/shuvinexofficial143-design/indore-restro/actions/runs/45825289106. The first newer integration run reached six passed scripts then failed at an ambiguous menu-test selector. Corrected selectors and expanded transfer/manual-order/audit/item-ready tests at 0388b03. All previous expanded tests passed at 11dd648 (application 45825997181, database 45825997237). December 1 calendar/media commit 5f80efb passed both suites (46646219531, 46646207794). Hindi homepage/menu and calendar/media integration at 8519c12 passed application 46646515677 and database 46646515760. Further booking retry/readiness and reservation/event localization changes at df056f9 are under fresh CI; check exact commit before release.
## Still outstanding
Neon live database access unavailable; Vercel project creation returned 403. Cashfree sandbox credentials, external provider exercise/refunds/reconciliation remain unverified; no real payments. Complete licensed dish photos, remaining customer/staff Hindi localization, user-owned media uploads, contact/social/logo editor, external AI/messaging/calling, production security/accessibility/performance, compliance and deployment review are not fully delivered. Keep opt-in modes disabled until reviewed.
