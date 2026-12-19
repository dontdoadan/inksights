import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const CANONICAL_URL = "https://getinksights.co.uk/terms";
const POLICY_VERSION = "2026-07-28";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Website and Service Terms | INKSIGHTS" },
      { name: "description", content: "Terms for using the INKSIGHTS website, tools, educational content and scoped tattoo studio services." },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal and service terms"
      title="Website and Service Terms"
      description={`Policy version ${POLICY_VERSION}. These terms govern public website use. A paid engagement will also have an offer-specific scope, price, delivery terms and cancellation conditions.`}
    >
      <h2>About INKSIGHTS</h2>
      <p>INKSIGHTS is a UK business providing growth diagnostics and consultancy for established tattoo studios. INKSIGHTS is not a limited company. You can contact INKSIGHTS at <a href="mailto:support@getinksights.co.uk">support@getinksights.co.uk</a>.</p>
      {/* TODO before go-live: insert the public business address here. Do not publish the terms page without it. */}
      <p>Business address: [TO BE ADDED BEFORE GO-LIVE]</p>

      <h2>About the website</h2>
      <p>INKSIGHTS provides information, interactive tools and services intended primarily for UK tattoo studios, with a separate client-education resource section. Website access does not create a consultancy or service contract.</p>

      <h2>Educational content</h2>
      <p>Articles, calculators, scorecards and interactive tools are general educational resources. They simplify complex and variable subjects and should not be treated as a guaranteed quote, medical diagnosis, legal opinion, financial advice or replacement for a qualified professional.</p>
      <p>Tattoo aftercare content must be read alongside the specific instructions from the artist who performed the procedure. Medical warning signs require appropriate healthcare assessment.</p>

      <h2>Estimates and projections</h2>
      <p>Any calculator, model, score or projected commercial effect is an illustration based on the information entered and the assumptions shown. Actual prices, rankings, enquiries, bookings, cancellations, retention and revenue can differ materially.</p>

      <h2>How a paid engagement begins</h2>
      <p>A paid engagement begins only when INKSIGHTS and the client agree the offer, scope, price, access, dependencies and delivery conditions. Where the public offer page and an agreed written scope differ, the later agreed written scope governs.</p>
      <p>Clients must provide accurate information, lawful access and timely approvals. Delays, withheld access, changed requirements or incomplete information may pause delivery, change delivery dates or require a revised scope and price.</p>

      <h2>Studio Opportunity Audit terms</h2>
      <p><strong>INKSIGHTS Studio Opportunity Audit:</strong> £395 for each of the first five founding studios, then £595. No VAT is added. One established UK tattoo studio location per audit; multi-site analysis is quoted separately. Founding places are allocated in payment order and a place is not reserved until payment is received. Payment is in full upfront.</p>
      <p>The audit includes identification of the single primary commercial constraint, a quantified opportunity range in owner-controlled gross profit with assumptions stated, a prioritised 90-day plan, and an honest next-step recommendation — including a recommendation not to buy further work where that is the right answer. Written findings are delivered within five working days of receiving complete data, followed by one 60-minute findings session scheduled within the next 10 working days. Working days exclude weekends and England and Wales bank holidays.</p>
      <p>The client completes the data request within 10 business days of payment and attends the findings session. The delivery clock starts only when the data is complete enough to analyse. INKSIGHTS may decline and refund in full before work starts if the studio is not a fit or cannot provide the minimum data.</p>
      <p>Implementation, ongoing support, artist-by-artist performance management, and financial, tax or legal advice are not included. No bookings or revenue are guaranteed. One round of factual corrections or clarification questions is included within seven calendar days of the findings session; new data or a new analysis is quoted separately.</p>
      <p><strong>Refunds:</strong> a full refund applies if the client cancels before submitting data and before analysis begins, or if INKSIGHTS cannot deliver. Once analysis begins, the fee is non-refundable because the slot and work are committed.</p>
      <p><strong>Founding exchange:</strong> in return for the founding price, the studio provides feedback and permits use of anonymised results. The studio is named only with separate written approval. Studio data is used only to deliver the audit and is not shared identifiably without permission.</p>
      <p><strong>Audit credit:</strong> £150 of the audit fee comes off the price of a one-problem fix or the first month of a 90-day programme if it starts within 14 calendar days of the findings session. One credit per studio, no cash alternative, not transferable.</p>
      <p>Any further work after the audit is scoped and priced in writing before it begins. No programme or monthly price is published on this website.</p>

      <h2>Performance-linked pricing</h2>
      <p>INKSIGHTS may offer an optional performance-linked fee only as part of a signed written scope. It is not a standalone public checkout product and there is no default public performance-fee percentage.</p>
      <p>The underlying commercial model is: number of clients × average transaction value × purchase frequency. A performance fee may be calculated only from verified incremental revenue or agreed contribution that meets the written attribution rules.</p>
      <p>Before any performance-linked invoice can be raised, the written scope must define the baseline period, measurement window, fee percentage, eligible revenue or contribution, direct-cost treatment, exclusions, evidence sources, and adjustments for material changes such as pricing, capacity, staffing, advertising, seasonality or opening hours.</p>
      <p>The client must be given the calculation and supporting evidence for review. Sample data, projections, unattributed revenue and changes outside the agreed scope are not billable uplift.</p>

      <h2>Cancellation and refunds</h2>
      <p>For the Studio Opportunity Audit, the refund rule above applies: full refund before data submission and before analysis begins, or if INKSIGHTS cannot deliver; non-refundable once analysis begins. For any other fixed-scope engagement, where INKSIGHTS cannot accept or commence the work, payment should be returned. Once client-specific work has begun, any refund is limited to undelivered work unless the written scope states otherwise or a legal right applies.</p>
      <p>Nothing in these terms limits a right that cannot lawfully be excluded.</p>

      <h2>Prices, tax and invoices</h2>
      <p>Public prices are stated in pounds sterling. INKSIGHTS is not VAT-registered, so no VAT is added to the audit price. The checkout, invoice or written proposal will confirm the amount payable.</p>
      <p>A public price does not guarantee availability, qualification or acceptance of a project.</p>

      <h2>No guaranteed commercial outcome</h2>
      <p>INKSIGHTS does not guarantee search rankings, platform visibility, enquiry volume, bookings, retention, revenue or a specific return on investment. Results depend on market conditions, studio reputation, offer quality, implementation, access, timing, platform changes and other factors outside INKSIGHTS&apos;s control.</p>

      <h2>Third-party services</h2>
      <p>The website may discuss or link to software, platforms and external guidance. Product features, pricing and availability can change. Verify current vendor documentation before purchasing or migrating. INKSIGHTS is not responsible for third-party outages, policy changes or external content.</p>

      <h2>Communications and automation</h2>
      <p>Clients remain responsible for approving their booking, cancellation, consent, privacy and marketing policies. INKSIGHTS does not replace professional legal advice and will not intentionally send unapproved marketing communications. Automated systems must retain an appropriate human exception and escalation route.</p>

      <h2>Acceptable use</h2>
      <p>Do not attempt to disrupt the website, bypass security controls, submit unlawful or misleading information, scrape personal data, impersonate another studio or use the tools to harm another person or business.</p>

      <h2>Intellectual property</h2>
      <p>Unless stated otherwise, INKSIGHTS owns the website design, copy, tools, assessment logic, original graphics and service materials. You may link to public pages and share normal excerpts with attribution. You may not reproduce substantial parts, resell tools or remove branding without permission.</p>

      <h2>Liability</h2>
      <p>Nothing in these terms excludes liability that cannot lawfully be excluded. Subject to that, INKSIGHTS is not responsible for indirect or consequential loss arising solely from reliance on free website content, estimates or third-party information. Paid-service liability may also be addressed in the agreed service order.</p>

      <h2>Changes and availability</h2>
      <p>Pages, tools, offers and prices may be updated, withdrawn or replaced. INKSIGHTS may suspend access for maintenance, security or legal reasons. Material commercial changes receive a new policy version and should be reflected in the relevant checkout, proposal or service order.</p>

      <h2>Governing law</h2>
      <p>These website terms are governed by the laws of England and Wales, subject to any mandatory consumer or local rights that apply.</p>

      <h2>Contact</h2>
      <p>Questions can be submitted through the <a href="/contact">secure INKSIGHTS contact form</a> or by emailing <a href="mailto:support@getinksights.co.uk">support@getinksights.co.uk</a>.</p>
    </LegalPage>
  );
}
