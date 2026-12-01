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
- Website editor selects hero, ambience and three gallery images from existing five illustrative photo presets; gallery visibility. No arbitrary external URL; later upload library is described below.
- Persistent English/Hindi switch on homepage/menu/navigation and booking/event screens; staff and custom dish text still English. No machine translation of stored data.
- Booking retry validation with transaction-scoped token lock, conflict detection for modified request and cross-type token reuse. Private owner/manager readiness screen and deployment runbook.
## Verification
Core plus extended admin/customer integration passed at c5d3fa4: application https://github.com/shuvinexofficial143-design/indore-restro/actions/runs/45824890432 and database https://github.com/shuvinexofficial143-design/indore-restro/actions/runs/45824890524.
Application checks passed for the subsequent item-ready and transfer/report code at ce2abfd: https://github.com/shuvinexofficial143-design/indore-restro/actions/runs/45825289106. The first newer integration run reached six passed scripts then failed at an ambiguous menu-test selector. Corrected selectors and expanded transfer/manual-order/audit/item-ready tests at 0388b03. All previous expanded tests passed at 11dd648 (application 45825997181, database 45825997237). December 1 calendar/media commit 5f80efb passed both suites (46646219531, 46646207794). Hindi homepage/menu and calendar/media integration at 8519c12 passed application 46646515677 and database 46646515760. Further booking retry/readiness and reservation/event localization changes at df056f9 passed both suites (46646941915, 46646942089).
## Latest batch — December 1
- Customer ordering, cart, checkout, QR requests, tracking, account/favorite/feedback controls and device order history bilingual. Custom catalog descriptions and most staff screens remain English.
- Tenant/customer/table-scoped cart persistence per browser tab; invalid and unavailable lines pruned; direct cart/checkout links. Booking status with opaque token and revoked-demo access checks.
- Branding name/tagline/contact note, homepage section visibility, public licensed logo/gallery/dish upload; 17 migrations. Images are re-encoded to WebP, capped and tenant-scoped. No real private data or external storage.
- Unresolved checkout retry key persists across reloads. A changed request is blocked until the user checks the previous tracking link and explicitly starts another attempt.
- Verified checkpoint 40ecd0d: application 46655426137 and PostgreSQL 46655425999 both PASS (cart/booking tracking/Hindi ordering). Branding/upload foundation 2c733a9 passed application 46657215513 and database 46657215512. Expanded raster upload commit a1a4b69 application passed; database browser test initially failed on a brand text selector. Later customer localization exposed a TypeScript variable shadowing error. Both corrected at 96a4d60, with application 46658141050 and database 46658140951 PASS, including all eight integration scripts, uploaded media rejection/replacement/expiry, lost-response order retry and booking revocation. Added opt-in PWA install/update controls and static offline sample menu at 153f828; fresh PWA CI 46658407733 and database 46658407778 require completed results before release.
## Still outstanding
Neon live database access unavailable; Vercel project creation returned 403. Cashfree sandbox credentials, external provider exercise/refunds/reconciliation remain unverified; no real payments. Complete licensed dish photo coverage, staff Hindi localization and server message translations, real contact/social/map integration, external AI/messaging/calling, production security/accessibility/performance, compliance and deployment review are not fully delivered. Keep opt-in modes disabled until reviewed.
