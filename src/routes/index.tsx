import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/interactive-home";
import { FormattedNumber, JsonLd, PrimaryButton, PublicShell, SecondaryButton } from "@/components/public-site";

const CANONICAL_URL = "https://getinksights.co.uk/";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Tattoo Studio Growth & Intelligence | INKSIGHTS" },
      { name: "description", content: "Find what is holding your UK tattoo studio back. Start with a free Growth Check, then explore the £395 Studio Intelligence Audit and practical next steps." },
      { property: "og:title", content: "Tattoo Studio Growth & Intelligence | INKSIGHTS" },
      { property: "og:description", content: "Find the commercial constraint holding your tattoo studio back, then act on the evidence." },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

const signals = [
  {
    name: "Visibility",
    score: 78,
    title: "Visibility — being found by the right clients",
    body: "Local search, Maps and public profiles decide whether nearby clients ever see the studio. A strong score here means demand exists; the constraint is probably further down the journey.",
  },
  {
    name: "Conversion",
    score: 42,
    title: "Conversion — enquiries becoming bookings",
    body: "What happens between enquiry and deposit is where most studios leak quietly. Slow replies, unclear next steps and unassigned enquiries cost bookings that marketing cannot replace.",
  },
  {
    name: "Capacity",
    score: 71,
    title: "Capacity — artist time producing revenue",
    body: "Diary gaps, cancellations, pricing and artist mix decide how much revenue each chair can produce. Full diaries are not the same as profitable diaries.",
  },
  {
    name: "Retention",
    score: 55,
    title: "Retention — clients coming back",
    body: "Repeat projects, rebooking, referrals and reactivation are the cheapest demand a studio owns. Measured properly, they show whether growth compounds or resets every month.",
  },
] as const;

const trustItems = [
  ["Evidence first", "Observed data, estimates and unknowns are labelled separately. Nothing is invented."],
  ["No revenue promises", "We agree what can be measured and report the result with its limitations."],
  ["Stop at any stage", "The free check stands alone. Paid help is a separate decision, every time."],
] as const;

const routes = [
  {
    step: "Start here · Free",
    title: "Studio Growth Check",
    audience: "For owners who want a first read on where the room to improve might be, using their own monthly figures.",
    meta: [
      ["Price", "Free"],
      ["Time", "A few minutes, result immediately"],
      ["You get", "An opportunity estimate and the smallest useful next step"],
    ],
    href: "/studio-growth-check",
    cta: "Run the free Growth Check",
    featured: true,
  },
  {
    step: "Focused fix · £249 one-off",
    title: "72-Hour Visibility Fix",
    audience: "For studios where the problem is already clear: public visibility or an unclear booking route.",
    meta: [
      ["Price", "£249 one-off"],
      ["Time", "Three working days after payment and intake"],
      ["You get", "A focused review, agreed corrections and follow-up"],
    ],
    href: "/offers/72-hour-visibility-fix",
    cta: "See the Visibility Fix",
    featured: false,
  },
  {
    step: "Full diagnosis · £395 one-off",
    title: "Studio Intelligence Audit",
    audience: "For owners who want the whole picture before spending on marketing, software or expansion.",
    meta: [
      ["Price", "£395 founding place — five places, no VAT added, then £595"],
      ["Time", "Report within five working days of complete intake"],
      ["You get", "Evidence-led PDF report, top three priorities, 90-day plan and a findings session"],
    ],
    href: "/offers/studio-intelligence-audit",
    cta: "Explore the £395 audit",
    featured: false,
  },
] as const;

const diagnosisSteps = [
  ["01 · Baseline", "Record the starting position", "Studio context, public evidence and the figures you already have — with data gaps named, not filled with guesses."],
  ["02 · Constraint", "Find the problem worth fixing first", "Visibility, conversion, capacity and retention affect each other. The diagnosis ranks them by evidence, impact and effort."],
  ["03 · Measure", "Change one thing, then check", "One prioritised intervention with an agreed measure, reviewed against the baseline — so you know whether it worked."],
] as const;

const evidenceItems = [
  ["Sample audit report", "A complete worked example for a fictional studio, labelled illustrative throughout."],
  ["Published methodology", "Evidence labels, benchmark rules and confidence standards, open to inspection."],
  ["Fixed scope, fixed price", "What is included, what is not, and when you receive it — agreed before payment."],
] as const;

const resources = [
  ["/pricing-benchmark", "Free tool", "Pricing Benchmark", "Compare your rates with reference bands alongside booking lead time — a planning aid, not a reason to raise prices automatically.", "Open the tool"],
  ["/tattoo-studio-growth", "Growth guide", "How to Grow a Tattoo Studio", "Visibility, conversion, capacity, transaction value and client return — and how to identify the next constraint.", "Read the guide"],
  ["/tattoo-studio-booking", "Operations guide", "Tattoo Studio Booking", "The path from enquiry through qualification, deposit, appointment and follow-up — without reducing booking to a calendar tool.", "Read the guide"],
] as const;

const faqs = [
  ["Who is INKSIGHTS for?", "Established UK tattoo studios with three or more artists and an owner who can act on the findings. Smaller studios can enquire about fit."],
  ["What is the difference between the free check and the £395 audit?", "The Growth Check calculates a first-pass estimate from figures you provide. The audit reviews studio, market and customer-journey evidence and delivers prioritised recommendations, a 90-day plan and a findings session. Neither is a financial audit."],
  ["Do I have to buy every stage?", "No. The next step depends on the question and the evidence. Implementation and monitoring are separate decisions, scoped only where justified."],
  ["What if I do not have reliable studio numbers?", "Do not enter zero for information you do not know. Missing figures are labelled as missing, and better measurement may itself be the first recommendation."],
  ["Can you guarantee more bookings or revenue?", "No. Outcomes depend on demand, the studio and implementation. We agree what can be measured and report the result with its limitations."],
] as const;

function SignalModel() {
  const [active, setActive] = useState(0);
  const signal = signals[active];

  return (
    <div className="glow-card rounded-3xl border border-mint/30 bg-ink p-6 shadow-2xl shadow-black/40 md:p-7" aria-label="Illustrative studio signal model">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Studio signal model</span>
        <span className="whitespace-nowrap rounded-full bg-mint-soft px-3 py-1 text-[11px] font-bold tracking-wide text-ink-deep">Illustrative example</span>
      </div>
      <h2 className="mt-3 font-display text-xl font-bold text-ice">See how a studio review works</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Made-up scores to explain the method — not a live scan, benchmark or client result. Select an area:
      </p>

      <div className="mt-5 space-y-2.5">
        {signals.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(index)}
              className={`block min-h-11 w-full rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint ${
                selected ? "border-mint bg-mint/10" : "border-border bg-ink-deep/60 hover:border-mint/50"
              }`}
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-bold text-ice">{item.name}</span>
                <span className="num-display font-display text-xl font-black text-mint-soft">
                  {item.score}
                  <small className="num-unit text-xs font-bold text-muted-foreground">/100</small>
                </span>
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-border/60" aria-hidden="true">
                <span className="signal-bar-fill block h-full rounded-full" style={{ "--signal-score": `${item.score}%`, "--signal-delay": `${index * 120}ms` } as CSSProperties} />
              </span>
            </button>
          );
        })}
      </div>

      <div key={signal.name} className="signal-detail-enter mt-5 min-h-24 border-t border-border pt-4" aria-live="polite">
        <h3 className="font-display text-base font-bold text-ice">{signal.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{signal.body}</p>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <Reveal>
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</p>
        <h2 className="mt-4 text-balance font-display text-3xl font-black tracking-tight text-ice sm:text-4xl md:text-5xl">{title}</h2>
        {description ? <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
    </Reveal>
  );
}

function Index() {
  return (
    <PublicShell>
      <JsonLd data={[{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://getinksights.co.uk/#organization",
        name: "INKSIGHTS",
        alternateName: "INKSIGHTS Tattoo Studio Growth Intelligence",
        url: CANONICAL_URL,
        logo: "https://getinksights.co.uk/brand/logo-v3/primary-dark.svg",
        description: "Growth intelligence and commercial systems designed specifically for UK tattoo studios.",
        areaServed: { "@type": "Country", name: "United Kingdom" },
        contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: "contact@getinksights.co.uk", availableLanguage: "English" }, { "@type": "ContactPoint", contactType: "sales", email: "commercial@getinksights.co.uk", availableLanguage: "English" }],
        knowsAbout: [
          "tattoo studio growth",
          "tattoo studio SEO",
          "tattoo studio marketing",
          "tattoo studio booking",
          "tattoo studio management",
          "tattoo studio revenue",
          "tattoo client retention",
        ],
      }, {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://getinksights.co.uk/#website",
        name: "INKSIGHTS",
        alternateName: "INKSIGHTS Tattoo Studio Growth Intelligence",
        url: CANONICAL_URL,
        publisher: { "@id": "https://getinksights.co.uk/#organization" },
      }]} />

      {/* 1. Hero: one message, one primary action, the model shown once */}
      <section className="brand-dark cinematic-hero hero-ambient relative overflow-hidden">
        <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
        <div className="ambient-orb ambient-orb-two" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink-deep/30 to-ink-deep" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">For UK tattoo studio owners</p>
                <h1 className="mt-5 max-w-[11ch] text-balance font-display text-5xl font-black leading-[1.04] tracking-tight text-ice sm:text-6xl xl:text-7xl">
                  Know what is holding <span className="hero-title-accent">your studio back.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                  INKSIGHTS helps established UK tattoo studios find the problem worth fixing first — then measure what changes. Start free with your own figures. Choose paid help only when the next step is clear.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
                  <a href="/offers/studio-intelligence-audit" className="inline-flex min-h-11 items-center border-b-2 border-mint/40 pb-0.5 font-bold text-mint-soft transition hover:border-mint-soft">
                    See the £395 audit
                  </a>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-ice">Built for studios with 3+ artists.</strong> Free result shown immediately. No payment, no sales call.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <SignalModel />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Trust strip: honesty before any pricing */}
      <section className="brand-dark bg-ink-deep" aria-label="How INKSIGHTS works">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-6 border-y border-border py-7 md:grid-cols-3 md:gap-8">
            {trustItems.map(([title, text]) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-mint/15 text-mint" aria-hidden="true">
                  <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                </span>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  <strong className="block text-base text-ice">{title}</strong>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Router: three entry points */}
      <section className="brand-dark bg-ink-deep" id="services">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <SectionHead
            eyebrow="Your next step"
            title="Which stage are you at?"
            description="Start small. Go deeper only when the evidence calls for it. Three ways in — pick the one that matches your question."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {routes.map((route, index) => (
              <Reveal key={route.title} delay={index * 70} className="h-full">
                <article
                  className={`glow-card flex h-full flex-col rounded-3xl border p-7 ${
                    route.featured ? "border-mint bg-gradient-to-b from-mint/10 to-ink" : "border-border bg-ink"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{route.step}</p>
                  <h3 className="mt-3 font-display text-2xl font-black text-ice">{route.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{route.audience}</p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-5 text-[15px] leading-relaxed text-muted-foreground">
                    {route.meta.map(([label, value]) => (
                      <li key={label}>
                        <strong className="text-ice">{label}:</strong> {label === "Price" ? <FormattedNumber value={value} /> : value}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    {route.featured ? (
                      <PrimaryButton href={route.href}>{route.cta}</PrimaryButton>
                    ) : (
                      <SecondaryButton href={route.href}>{route.cta}</SecondaryButton>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl border border-dashed border-border px-6 py-5 leading-relaxed text-muted-foreground">
            <span>
              <strong className="text-ice">After diagnosis:</strong> implementation through the Primary Constraint Programme, and ongoing monitoring with Visibility Watch (£99/month), are scoped separately once a priority is evidenced.
            </span>
            <a href="/offers" className="inline-flex min-h-11 items-center font-bold text-mint-soft hover:text-mint">
              Compare all services →
            </a>
          </div>
        </div>
      </section>

      {/* 4. How diagnosis works */}
      <section className="brand-dark border-y border-border bg-ink" id="diagnose">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <SectionHead
            eyebrow="What we diagnose"
            title="Your revenue is an output. We look at the system creating it."
            description="More traffic is not automatically the answer. We find the first material point where demand, time or value is being lost."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {diagnosisSteps.map(([number, title, text], index) => (
              <Reveal key={number} delay={index * 70} className="h-full">
                <article className="glow-card h-full rounded-3xl border border-border bg-ink-deep p-7">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-mint-soft">{number}</p>
                  <h3 className="mt-4 font-display text-xl font-black text-ice">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <a href="/solutions" className="mt-8 inline-flex min-h-11 items-center font-bold text-mint-soft hover:text-mint">
            See what we diagnose in detail →
          </a>
        </div>
      </section>

      {/* 5. Evidence: the white chapter */}
      <section className="brand-light bg-ink-deep" id="evidence">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead
                eyebrow="Evidence you can inspect"
                title="See the deliverable before you buy it."
                description="No invented case studies. Until client outcomes can be published with permission, a baseline and a measurement period, we show you exactly what the work looks like."
              />
              <ul className="mt-8 space-y-5">
                {evidenceItems.map(([title, text]) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-mint/15 text-mint" aria-hidden="true">
                      <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                    </span>
                    <span className="leading-relaxed text-muted-foreground">
                      <strong className="block text-ice">{title}</strong>
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                <a href="/case-studies" className="inline-flex min-h-11 items-center font-bold text-mint hover:text-mint-soft">
                  See the examples and evidence standard →
                </a>
                <a href="/research-methodology" className="inline-flex min-h-11 items-center font-bold text-mint hover:text-mint-soft">
                  How the data is collected and verified →
                </a>
              </div>
            </div>

            <Reveal delay={100}>
              <div className="glow-card rounded-3xl border border-border bg-white p-7 shadow-2xl shadow-black/10 md:-rotate-1" aria-label="Illustrative sample audit report summary">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Sample report · Illustrative</p>
                <h3 className="mt-2 font-display text-[22px] font-black text-ice">Studio Intelligence Audit — summary</h3>
                <dl className="mt-4">
                  {[
                    ["Primary constraint", "Enquiry conversion"],
                    ["Top three priorities", "Ranked, with owners"],
                    ["90-day plan", "One measurable first step"],
                    ["Findings session", "45–60 minutes, included"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 border-t border-border py-3 text-[15px]">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-right font-bold text-ice">{value}</dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4 border-t border-border py-3 text-[15px]">
                    <dt className="text-muted-foreground">Evidence confidence</dt>
                    <dd>
                      <span className="inline-block rounded-full bg-mint/10 px-3 py-1 text-[13px] font-bold text-mint">Observed + estimated</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Resources: one tool, two guides */}
      <section className="brand-dark bg-ink-deep" id="resources">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <SectionHead eyebrow="Tools and guides" title="Understand the system before choosing the tactic." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {resources.map(([href, kind, title, text, cta], index) => (
              <Reveal key={href} delay={index * 70} className="h-full">
                <a href={href} className="glow-card block h-full rounded-3xl border border-border bg-ink p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{kind}</p>
                  <h3 className="mt-3 font-display text-xl font-black text-ice">{title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
                  <span className="mt-5 inline-flex min-h-11 items-center font-bold text-mint-soft">{cta} →</span>
                </a>
              </Reveal>
            ))}
          </div>
          <a href="/resources" className="mt-8 inline-flex min-h-11 items-center font-bold text-mint-soft hover:text-mint">
            Browse all studio tools and guides →
          </a>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="brand-dark border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <SectionHead eyebrow="Before you start" title="Clear answers before you commit." />
          <div className="mt-8 max-w-3xl">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group border-b border-border">
                <summary className="relative min-h-11 cursor-pointer list-none py-5 pr-10 font-display text-lg font-bold text-ice marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint [&::-webkit-details-marker]:hidden">
                  {question}
                  <span className="absolute right-1 top-4 text-2xl font-bold text-mint-soft group-open:hidden" aria-hidden="true">+</span>
                  <span className="absolute right-1 top-4 hidden text-2xl font-bold text-mint-soft group-open:block" aria-hidden="true">–</span>
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="brand-dark hero-ambient relative overflow-hidden bg-ink-deep">
        <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 text-center sm:px-6 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">Start with evidence</p>
          <h2 className="mx-auto mt-4 max-w-[18ch] text-balance font-display text-4xl font-black tracking-tight text-ice sm:text-5xl md:text-6xl">
            Stop guessing where the growth is.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Start with a free estimate based on your figures. If the opportunity needs investigation, the £395 audit provides the structured review and 90-day plan.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
            <a href="/offers/studio-intelligence-audit" className="inline-flex min-h-11 items-center border-b-2 border-mint/40 pb-0.5 font-bold text-mint-soft transition hover:border-mint-soft">
              Explore the £395 audit
            </a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
