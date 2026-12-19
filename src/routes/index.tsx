import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarX2,
  CheckCircle2,
  Clock3,
  FileText,
  MessageSquareOff,
  PoundSterling,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { Reveal } from "@/components/interactive-home";
import { Card, JsonLd, PrimaryButton, PublicShell } from "@/components/public-site";
import { FOUNDING_AUDIT_CTA_HREF, FOUNDING_AUDIT_CTA_LABEL } from "@/lib/founding-audit";

const CANONICAL_URL = "https://getinksights.co.uk/";
const TITLE = "INKSIGHTS | Studio Opportunity Audit for UK Tattoo Studios";
const DESCRIPTION =
  "The INKSIGHTS Studio Opportunity Audit finds the one problem costing your studio the most money each month. £395 founding price for the first five studios, then £595. No VAT added. Written findings in five working days, then a 60-minute findings session.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: CANONICAL_URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

const problems = [
  [CalendarX2, "Empty artist days", "Chairs sitting empty while fixed costs keep running."],
  [MessageSquareOff, "Enquiries answered late", "Messages replied to slowly — or never followed up at all."],
  [Clock3, "Cancellations with no cushion", "Late cancellations and no-shows with no deposit to soften them."],
  [PoundSterling, "Prices set years ago", "Day rates that have not moved while costs have."],
  [RefreshCcw, "Clients who never rebook", "Good work that does not turn into repeat projects or referrals."],
] as const;

const deliverables = [
  "Your single primary commercial constraint, identified from your own numbers",
  "A quantified opportunity range in owner-controlled gross profit, with assumptions stated",
  "A prioritised 90-day plan: what to fix first, and what to ignore for now",
  "An honest recommendation — including “don’t buy anything yet” if that is the answer",
  "Written findings within five business days of complete data, plus a 60-minute findings session",
];

const steps = [
  {
    title: "Claim a founding place",
    text: "Pay £395 securely online to claim one of the five founding places. No VAT added, no sales call. Places are allocated in payment order — a place is not reserved until payment is received.",
  },
  {
    title: "Complete a one-page data request",
    text: "Bookings, enquiries, cancellations, pricing and repeat business. Rough figures are fine; you do not need perfect records to start.",
  },
  {
    title: "Get findings, then decide",
    text: "Written findings within five business days of complete data, followed by a 60-minute session to walk through them and decide your next move.",
  },
];

const faqs = [
  [
    "What data do you need?",
    "One page: resident artists and rates, roughly three months of bookings, enquiry volumes and how they are handled, cancellations and no-shows, and repeat/rebooking behaviour. Estimates are fine.",
  ],
  [
    "How long does it take me?",
    "About an hour to gather the figures, plus the 60-minute findings session. The analysis itself is our job, not yours.",
  ],
  [
    "What if the answer is “do nothing”?",
    "Then that is what the report says. A clear “not yet” can save you far more than £395 in work that would not have paid back.",
  ],
  [
    "Why is there no sales call?",
    "The price and terms are published on this page, so you can decide without being sold to. If you would rather talk first, use the contact form and we will reply within one working day.",
  ],
  [
    "What happens after the audit?",
    "You get a clear recommendation: a one-problem fix, a 90-day programme, monitoring, or no further work. The audit is designed to be valuable even if you never buy anything else. If you start a fix or the programme within 14 days of the findings session, £150 of the audit fee comes off the price. The credit can be used once.",
  ],
] as const;

const terms = [
  [
    ShieldCheck,
    "Refund before work starts",
    "Full refund if you cancel before submitting data, and a full refund if INKSIGHTS cannot deliver. Once analysis begins, the fee is non-refundable because the slot and work are committed.",
  ],
  [
    PoundSterling,
    "£150 credit towards a fix or programme",
    "Start a one-problem fix or the 90-day programme within 14 days of the findings session and £150 of the audit fee comes off the price. One credit, used once.",
  ],
  [
    FileText,
    "No guaranteed results",
    "No guarantee of bookings or revenue — anyone promising that is guessing with your money. You get evidence, assumptions stated, and a priority order.",
  ],
  [
    Target,
    "One location",
    "The founding price covers one established studio location. Multi-site analysis is quoted separately.",
  ],
] as const;

function ClaimCta({ note = true }: { note?: boolean }) {
  return (
    <div>
      <PrimaryButton href={FOUNDING_AUDIT_CTA_HREF}>{FOUNDING_AUDIT_CTA_LABEL}</PrimaryButton>
      {note ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          First five studios only, then £595. No VAT added. No sales call. Secure payment
          reserves your place.
        </p>
      ) : null}
    </div>
  );
}

function Index() {
  return (
    <PublicShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://getinksights.co.uk/#organization",
            name: "INKSIGHTS",
            url: CANONICAL_URL,
            description: DESCRIPTION,
            areaServed: { "@type": "Country", name: "United Kingdom" },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://getinksights.co.uk/#website",
            name: "INKSIGHTS",
            url: CANONICAL_URL,
            publisher: { "@id": "https://getinksights.co.uk/#organization" },
          },
        ]}
      />

      {/* Hero — one decision: claim a founding audit */}
      <section className="brand-dark cinematic-hero hero-ambient relative overflow-hidden">
        <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
        <div className="ambient-orb ambient-orb-two" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink-deep/30 to-ink-deep" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <Reveal>
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-mint backdrop-blur-xl">
                <Sparkles className="h-4 w-4" /> For established UK tattoo studios with 5–9
                resident artists
              </div>
              <h1 className="mt-7 text-balance font-display text-4xl font-bold leading-tight tracking-tight text-ice sm:text-5xl md:text-6xl xl:text-7xl">
                Find the one constraint <span className="text-mint">costing your studio the most.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                The Studio Opportunity Audit reviews your bookings, enquiries, pricing,
                cancellations and repeat business, then shows you — in owner-profit terms — what
                to fix first. Written findings in five business days, plus a 60-minute session to
                walk through them.
              </p>
              <div className="mt-9">
                <ClaimCta />
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Not sure yet?{" "}
                <a
                  href="/studio-growth-check"
                  className="font-bold text-mint underline-offset-4 hover:underline"
                >
                  Try the free Studio Growth Check
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The problem, in owner language */}
      <section className="brand-dark border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">The problem</p>
            <h2 className="mt-4 max-w-4xl text-balance font-display text-4xl font-black text-ice md:text-6xl">
              Most studios have all five leaks. Usually one is costing far more than the rest.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Guessing which one to fix first wastes months. The audit uses your own numbers to
              find out.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {problems.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 60} className="h-full">
                <Card className="h-full bg-ink-deep p-6">
                  <Icon className="h-7 w-7 text-mint" />
                  <h3 className="mt-5 font-display text-lg font-black text-ice">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="brand-dark border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">
                  The Studio Opportunity Audit
                </p>
                <h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-5xl">
                  What you get for £395
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  A diagnosis, not a sales call in disguise. The audit has to be worth £395 even
                  if you never buy anything from INKSIGHTS again.
                </p>
                <div className="mt-8">
                  <ClaimCta />
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ul className="space-y-4">
                {deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 rounded-2xl border border-border bg-ink p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-mint" />
                    <span className="leading-relaxed text-ice">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="brand-dark border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">How it works</p>
            <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl font-black text-ice md:text-5xl">
              Three steps. No sales call.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 70} className="h-full">
                <Card className="h-full bg-ink-deep p-7">
                  <p className="font-display text-5xl font-black text-mint">{i + 1}</p>
                  <h3 className="mt-5 font-display text-xl font-black text-ice">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why founding, why £395 */}
      <section className="brand-dark border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">
                  Why founding, why £395
                </p>
                <h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-5xl">
                  Five places at £395. Then £595.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  INKSIGHTS is taking its first five audit studios at the founding price of £395
                  instead of £595. In return, founding studios give honest feedback and permission
                  to use anonymised results. Your studio is named only with separate written
                  approval.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  This is honest scarcity, not a countdown timer: when five places are paid, the
                  price rises to £595.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-3xl border border-mint/30 bg-ink p-8 md:p-10">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">
                  Founding audit
                </p>
                <p className="mt-4 font-display text-6xl font-black text-ice">
                  £395{" "}
                  <span className="align-middle text-xl font-bold text-muted-foreground line-through">
                    £595
                  </span>
                </p>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" /> No VAT added
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" /> One studio
                    location
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" /> Findings in
                    five business days of complete data
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" /> 60-minute
                    findings session included
                  </li>
                </ul>
                <div className="mt-8">
                  <ClaimCta />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who it is / isn't for */}
      <section className="brand-dark border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">Fit</p>
            <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl font-black text-ice md:text-5xl">
              Who this is for — and who it isn’t
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal className="h-full">
              <Card className="h-full bg-ink-deep p-7">
                <Target className="h-7 w-7 text-mint" />
                <h3 className="mt-5 font-display text-xl font-black text-ice">A good fit</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li>Established UK studio, ideally 5–9 resident artists</li>
                  <li>You control booking, pricing and enquiry follow-up</li>
                  <li>You are willing to share basic numbers, even rough ones</li>
                  <li>You suspect money is leaking but don’t know where it matters most</li>
                </ul>
              </Card>
            </Reveal>
            <Reveal delay={80} className="h-full">
              <Card className="h-full bg-ink-deep p-7">
                <XCircle className="h-7 w-7 text-mint" />
                <h3 className="mt-5 font-display text-xl font-black text-ice">Not a fit</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li>Single-artist setups</li>
                  <li>Anyone wanting guaranteed bookings or revenue</li>
                  <li>Studios that cannot or will not share data</li>
                  <li>
                    Multi-site groups at this price — quoted separately. If it isn’t a fit, we
                    decline and refund in full before work starts.
                  </li>
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Terms up front */}
      <section className="brand-dark border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">
                Terms, up front
              </p>
              <h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-5xl">
                No small print surprises
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {terms.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 60} className="h-full">
                <Card className="h-full bg-ink p-6">
                  <Icon className="h-7 w-7 text-mint" />
                  <h3 className="mt-5 font-display text-lg font-black text-ice">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="brand-dark border-b border-border bg-ink">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">Questions</p>
            <h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-5xl">
              Before you claim a place
            </h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-border bg-ink-deep p-6"
              >
                <summary className="cursor-pointer list-none font-display text-lg font-black text-ice marker:hidden">
                  {question}
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="brand-dark relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="rounded-3xl border border-mint/30 bg-ink-deep p-8 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-mint">
                  Five founding places
                </p>
                <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl font-black text-ice md:text-6xl">
                  £395 now, £595 after the first five.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Find the constraint costing your studio the most, get a 90-day plan, and hear
                  honestly whether further work is worth it. No VAT added. No sales call.
                </p>
                <p className="mt-5 text-sm text-muted-foreground">
                  Not ready?{" "}
                  <a
                    href="/studio-growth-check"
                    className="font-bold text-mint underline-offset-4 hover:underline"
                  >
                    Run the free Studio Growth Check
                  </a>{" "}
                  ·{" "}
                  <a href="/offers" className="font-bold text-mint underline-offset-4 hover:underline">
                    Other ways to work with INKSIGHTS
                  </a>
                </p>
              </div>
              <div>
                <ClaimCta />
                <a
                  href="/offers/studio-intelligence-audit"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-mint hover:text-mint-soft"
                >
                  Read the full audit details <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
