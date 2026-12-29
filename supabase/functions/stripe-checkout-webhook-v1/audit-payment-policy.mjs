/** Fail-closed acceptance policy for the £395 founding Studio Intelligence Audit.
 * Signed webhook verification happens before this function is called.
 * Metadata alone is never proof of payment or price.
 */
export const AUDIT_PAYMENT_LINK_ID = 'plink_1UoV8JCX6YhLOssgjwaawP42';
export const AUDIT_PRICE_PENCE = 39500;
export const AUDIT_CURRENCY = 'gbp';
export const AUDIT_OFFER_NAME = 'Studio Intelligence Audit';

const CLAIMED_OFFERS = new Set([
  'studio_intelligence_audit',
  'studio-intelligence-audit',
  // Legacy Stripe wording on the active founding link. Recognised only so a
  // mismatched origin is rejected; canonical naming remains Studio Intelligence Audit.
  'studio_opportunity_audit',
  'studio-opportunity-audit',
]);

export function assessAuditCheckout(event, session) {
  const fail = (decision, reason) => ({ decision, reason });
  if (event?.livemode !== true) return fail('ignore', 'non_live_event');
  if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event?.type)) {
    return fail('ignore', 'unrelated_event_type');
  }
  if (!session || session.object !== 'checkout.session' || typeof session.id !== 'string' || !session.id) {
    return fail('reject', 'invalid_checkout_payload');
  }
  const claimedAudit = CLAIMED_OFFERS.has(
    String(session.metadata?.offer || session.metadata?.offer_slug || ''),
  );
  if (session.payment_link !== AUDIT_PAYMENT_LINK_ID) {
    return claimedAudit ? fail('reject', 'unverified_audit_checkout_origin') : fail('ignore', 'unrelated_checkout');
  }
  if (session.mode !== 'payment') return fail('reject', 'wrong_mode');
  if (session.status !== 'complete' || session.payment_status !== 'paid') {
    return fail('ignore', 'payment_not_confirmed');
  }
  if (session.currency?.toLowerCase() !== AUDIT_CURRENCY || session.amount_total !== AUDIT_PRICE_PENCE) {
    return fail('reject', 'wrong_currency_or_amount');
  }
  return { decision: 'accept', reason: 'verified_paid_founding_audit_link' };
}
