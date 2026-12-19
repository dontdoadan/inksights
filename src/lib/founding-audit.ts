/**
 * Founding audit checkout configuration.
 *
 * STRIPE PAYMENT LINK DROP-IN:
 * When the INKSIGHTS Stripe account is connected and the £395 Payment Link
 * (capped at five completed payments) exists, paste its URL below. Every
 * founding-audit CTA on the homepage will then point straight at checkout.
 * Until then the CTAs link to the contact form with the audit topic
 * preselected, and the copy promises a reply within one working day.
 */
export const STRIPE_PAYMENT_LINK_URL =
  "https://buy.stripe.com/28E00ibGrf0ubNbavh93y06";

export const FOUNDING_AUDIT_CTA_HREF =
  STRIPE_PAYMENT_LINK_URL || "/contact?topic=studio-intelligence-audit";

export const FOUNDING_AUDIT_CTA_LABEL = "Claim a founding place — £395";
