# £395 checkout fix readiness — 29 December 2026

Status: draft code for Daniel approval. Nothing merged, deployed, published or configured live by this PR.

## Canonical naming and price
- Offer name: **Studio Intelligence Audit** everywhere in code/docs.
- Legacy Stripe metadata/full-places wording says Studio Opportunity Audit; recognised in policy only to reject mismatched origins. Live Stripe wording change needs Daniel approval and is not in this PR.
- Active founding payment link: `plink_1UoV8JCX6YhLOssgjwaawP42`.
- Amount/currency gate: GBP 39,500p exactly.
- Stale server-side price reference removed from offer data; PR #165 still owns website checkout URL/copy alignment.

## Payment hardening in this PR
- Signed webhook verification remains upstream.
- Accept only live, complete, `payment_status=paid`, payment-mode sessions from the active founding link.
- Metadata alone never proves an audit payment.
- Unpaid/incomplete events are ignored; no pending order is upserted, so replay cannot downgrade paid to pending.
- Wrong link/amount/currency/mode returns 422 and creates no order/contact/CRM record.
- Missing buyer identity throws after order write, producing a retryable 500 rather than silent fulfilment acknowledgement.

## Buyer alert, onboarding and audit record
Implemented safely in code:
- `paid-onboarding-policy.mjs` builds an idempotent `integration_events` outbox payload keyed by Stripe session.
- Payload queues Daniel alert, buyer intake, audit-record create/link step and clock state `not_started_until_complete_intake`.
- Webhook persists outbox before CRM sync; persistence failure is retryable.

Still blocked before live use:
- No approved email provider/worker is wired to deliver Daniel alert or buyer intake.
- Audit-record table/RPC contract must be verified against live Supabase schema and reconciled with reports portal (`studios`/`audits`/`report_versions`) before writing audit records from webhook.
- Buyer/Daniel wording needs Daniel review.
- Founding-place numbering must come from Stripe completed-session count or a transactional database counter; do not invent it in webhook payload.

Precise follow-up files:
- `supabase/functions/stripe-checkout-webhook-v1/index.ts` — call approved audit-record RPC after schema verification.
- New approved worker/function — consume `integration_events`, send alert/intake, mark delivered/failed, retry with backoff.
- Supabase migration — only after baseline reconciliation and backup/restore proof; add uniqueness on Stripe session/audit link if missing.
- Reports portal reconciliation — link audit record to published report access, do not duplicate report system.

## CRM direct-sync readiness
Ported from draft PR #131 onto current main:
- Optional direct HubSpot transport when server-only `HUBSPOT_PRIVATE_APP_TOKEN` exists; Make remains fallback.
- Exact-email contact reuse, deterministic deal-name reuse, ambiguous-deal rejection, association ensure, status-only errors.
- No secret configured by this PR.

Blocked:
- Daniel must approve CRM route and secure token configuration through Supabase secrets UI/flow; never paste token in chat/code.
- Controlled HubSpot transaction must pass before production reliance.
- Direct transport does not create/associate company; company handling remains a gap versus Make route.
- Concurrent-worker deduplication is sequential retry safety, not atomic.

## Tests
Run locally from prepared files:
- `node --test tests/audit-payment-policy.test.mjs`
- `node --test tests/hubspot-direct-transport.test.mjs`

Not run:
- Live Stripe payment, sandbox payment, Supabase function deploy, HubSpot transaction, Make scenario, email delivery.
- Full repo build/typecheck/CI until PR checks run.
- Workflow-file CI wiring was not added because GitHub App workflow permission has previously blocked workflow pushes; add test steps to `.github/workflows/ci.yml` only with Daniel approval/permission confirmed.

## Release gate
Do not merge/deploy/drive traffic until Daniel approves each step, PR #165 website link is live, CRM configuration is proven, alert/intake delivery is wired, audit-record contract is verified, and one controlled end-to-end test traces checkout → order → contact → CRM → alert → intake.
