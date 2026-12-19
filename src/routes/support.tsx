import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  BadgePoundSterling,
  CreditCard,
  LifeBuoy,
  Mail,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  Card,
  JsonLd,
  PageHero,
  PrimaryButton,
  PublicShell,
  SecondaryButton,
  SectionHeading,
} from "@/components/public-site";

const CANONICAL_URL = "https://getinksights.co.uk/support";

const faq = [
  {
    question: "How do I contact INKSIGHTS support?",
    answer:
      "Use the secure contact form at getinksights.co.uk/contact, or email support@getinksights.co.uk. Include your studio name, the service involved and enough detail for INKSIGHTS to identify the issue. Do not send passwords, full card details, private API keys or verification codes.",
  },
  {
    question: "When will I receive my Studio Opportunity Audit findings?",
    answer:
      "Written findings are delivered within five working days of INKSIGHTS receiving your complete data, followed by a 60-minute findings session scheduled within the next 10 working days. The delivery clock starts only when the data is complete enough to analyse.",
  },
  {
    question: "What is the audit refund rule?",
    answer:
      "A full refund applies if you cancel before submitting your data and before analysis begins, or if INKSIGHTS cannot deliver. Once analysis begins, the fee is non-refundable because the slot and work are committed.",
  },
  {
    question: "Can I request a refund?",
    answer:
      "For the Studio Opportunity Audit: full refund before data submission and before analysis begins, or if INKSIGHTS cannot deliver; non-refundable once analysis begins. For other fixed-scope work, if INKSIGHTS cannot accept or commence the engagement, payment should be returned.",
  },
  {
    question: "Where do I send a privacy or data-rights request?",
    answer:
      "Use the secure contact form and select the privacy or data-request topic. The Privacy Notice explains how INKSIGHTS handles access, correction, deletion, restriction, objection, portability and consent-withdrawal requests where applicable.",
  },
  {
    question: "Can INKSIGHTS support diagnose a medical or tattoo-healing problem?",
    answer:
      "No. INKSIGHTS website and aftercare material is educational and does not replace advice from the tattoo artist or an appropriate healthcare professional. Medical warning signs require appropriate healthcare assessment.",
  },
];

export const Route = createFileRoute("/support")({
  component: SupportPage,
  head: () => ({
    meta: [
      { title: "Customer Support | INKSIGHTS" },
      {
        name: "description",
        content:
          "Customer support for INKSIGHTS services, billing, cancellations, technical issues, privacy requests and current tattoo studio offers.",
      },
      { property: "og:title", content: "Customer Support | INKSIGHTS" },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

function SupportPage() {
  return (
    <PublicShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />

      <PageHero
        eyebrow="Customer support"
        title={<>Get the right issue to the right place.</>}
        description={
          <>
            Support for existing INKSIGHTS clients, billing and cancellations, website problems, privacy requests and questions about current service delivery. For a new studio recommendation, use the free Growth Check instead.
          </>
        }
      >
        <PrimaryButton href="/contact">Contact support</PrimaryButton>
        <SecondaryButton href="/contact?topic=existing-client-support">Open the secure form</SecondaryButton>
      </PageHero>

      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading
            eyebrow="Start here"
            title="What do you need help with?"
            description="Choose the closest route and include the information below. That makes it easier to verify the issue without asking for sensitive credentials."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <Card>
              <LifeBuoy className="h-7 w-7 text-mint" />
              <h2 className="mt-5 font-display text-xl font-black text-ice">Existing client support</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Include your studio name, service or written scope, the relevant page or workflow, what happened and the outcome you need.
              </p>
              <a href="/contact" className="mt-5 inline-block text-sm font-bold text-mint hover:text-mint-soft">Open the support form</a>
            </Card>

            <Card>
              <CreditCard className="h-7 w-7 text-mint" />
              <h2 className="mt-5 font-display text-xl font-black text-ice">Billing or cancellation</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Include the studio name, billing email, offer name, invoice or receipt reference if available, and the transaction or renewal you are asking about.
              </p>
              <a href="/contact" className="mt-5 inline-block text-sm font-bold text-mint hover:text-mint-soft">Ask about billing</a>
            </Card>

            <Card>
              <Wrench className="h-7 w-7 text-mint" />
              <h2 className="mt-5 font-display text-xl font-black text-ice">Website or technical issue</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Send the page URL, device and browser, the steps that caused the issue, what you expected to happen and a screenshot where useful.
              </p>
              <a href="/contact" className="mt-5 inline-block text-sm font-bold text-mint hover:text-mint-soft">Report a technical issue</a>
            </Card>

            <Card>
              <ShieldCheck className="h-7 w-7 text-mint" />
              <h2 className="mt-5 font-display text-xl font-black text-ice">Privacy or data request</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Use the secure contact form for access, correction, deletion, restriction, objection, portability or consent questions where those rights apply.
              </p>
              <a href="/privacy" className="mt-5 inline-block text-sm font-bold text-mint hover:text-mint-soft">Read the Privacy Notice</a>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading
            eyebrow="Current service terms"
            title="Support rules for active INKSIGHTS offers."
            description="These summaries mirror the current website and service terms. A later signed service order or written scope takes priority where it contains client-specific terms."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Card className="bg-ink-deep">
              <BadgePoundSterling className="h-7 w-7 text-mint" />
              <h2 className="mt-5 font-display text-2xl font-black text-ice">Studio Opportunity Audit</h2>
              <p className="mt-2 font-bold text-mint">£395 founding place — first five studios, then £595. No VAT added.</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li>Payment is in full upfront; founding places are allocated in payment order.</li>
                <li>Written findings within five working days of complete data, then a 60-minute findings session within the next 10 working days.</li>
                <li>Full refund before data submission and before analysis begins, or if INKSIGHTS cannot deliver; non-refundable once analysis begins.</li>
                <li>£150 credit towards a one-problem fix or the first programme month if it starts within 14 days of the findings session.</li>
              </ul>
              <a href="/offers/studio-intelligence-audit" className="mt-5 inline-block text-sm font-bold text-mint">View the audit</a>
            </Card>

            <Card className="bg-ink-deep">
              <LifeBuoy className="h-7 w-7 text-mint" />
              <h2 className="mt-5 font-display text-2xl font-black text-ice">Anything else</h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Further work after an audit is scoped and priced in writing before it begins. Questions about an existing engagement: email support@getinksights.co.uk or use the contact form.
              </p>
              <a href="/contact" className="mt-5 inline-block text-sm font-bold text-mint">Contact INKSIGHTS</a>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 md:py-24">
          <div>
            <SectionHeading eyebrow="Cancellations and refunds" title="What the current policy says." />
            <div className="mt-7 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                For the Studio Opportunity Audit, a full refund applies if you cancel before submitting your data and before analysis begins, or if INKSIGHTS cannot deliver. Once analysis begins, the fee is non-refundable.
              </p>
              <p>
                For other fixed-scope work, if INKSIGHTS cannot accept or commence the engagement, payment should be returned. Once client-specific work has begun, any refund is limited to undelivered work unless the written scope states otherwise or a legal right applies.
              </p>
              <p>
                Nothing in the service terms limits a right that cannot lawfully be excluded.
              </p>
            </div>
            <a href="/terms" className="mt-6 inline-block text-sm font-bold text-mint hover:text-mint-soft">Read the full terms</a>
          </div>

          <div className="rounded-3xl border border-amber-300/30 bg-amber-300/10 p-7 md:p-9">
            <AlertTriangle className="h-8 w-8 text-amber-200" />
            <h2 className="mt-5 font-display text-2xl font-black text-ice">Keep sensitive information out of support messages.</h2>
            <p className="mt-4 text-sm leading-relaxed text-amber-300">
              Never send your password, a full payment-card number, card security code, private API key, one-time verification code or another person&apos;s confidential information. INKSIGHTS can investigate normal billing and technical issues using references, screenshots and account-identifying information without those secrets.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <SectionHeading eyebrow="Frequently asked questions" title="Common support questions." />
          <div className="mt-9 divide-y divide-border rounded-2xl border border-border bg-ink-deep px-5 md:px-7">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-8 font-bold text-ice marker:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-deep">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center md:py-24">
          <Mail className="mx-auto h-8 w-8 text-mint" />
          <h2 className="mt-5 font-display text-4xl font-black text-ice md:text-5xl">Still need help?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Send a clear description of the issue through the secure contact form. If your signed scope contains a specific support or escalation process, use that process first.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryButton href="/contact">Contact support</PrimaryButton>
            <SecondaryButton href="/contact?topic=existing-client-support">Open support form</SecondaryButton>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
