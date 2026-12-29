/** Pure payload builders for the paid-audit onboarding outbox.
 * No email is sent here. The webhook persists these payloads in
 * integration_events so a later approved worker/provider can deliver,
 * retry and audit each step without losing a paid buyer.
 */
export function buildPaidOnboardingOutbox({ sessionId, contactId, email, name, studio, amountTotal, currency, paymentLink }) {
  if (!sessionId || !contactId || !email) throw new Error('paid_onboarding_identity_missing');
  return {
    event_type: 'payment.completed',
    source_system: 'stripe',
    source_event_id: sessionId,
    idempotency_key: `stripe_checkout_paid:${sessionId}`,
    contact_ref: contactId,
    processing_status: 'received',
    payload: {
      event_kind: 'studio_intelligence_audit_paid',
      offer: 'studio-intelligence-audit',
      offer_name: 'Studio Intelligence Audit',
      payment_link: paymentLink || null,
      amount_total: amountTotal,
      currency,
      onboarding: {
        status: 'queued',
        audit_record_status: 'to_create_or_link',
        intake_status: 'queued',
        clock_status: 'not_started_until_complete_intake',
        buyer_email: email,
        buyer_name: name,
        studio_name: studio || null,
        buyer_next_step: 'Complete the INKSIGHTS studio intake. Estimates are fine and "do not know" is a valid answer. The five-business-day delivery clock starts when data is complete enough to analyse.',
        daniel_alert: {
          status: 'queued',
          title: 'Paid Studio Intelligence Audit received',
          next_action: 'Confirm intake email was sent, create/link the audit record, and start onboarding.',
        },
      },
    },
  };
}
