import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck2,
  CalendarX2,
  ChartNoAxesCombined,
  CheckCircle2,
  Eye,
  MousePointer2,
  Search,
  ShieldCheck,
  Star,
  Target,
  UsersRound,
  Wallet,
} from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/interactive-home";
import {
  JsonLd,
  PageHero,
  PrimaryButton,
  PublicShell,
  RevenueLeakageMap,
  SecondaryButton,
  SectionHeading,
} from "@/components/public-site";

const CANONICAL_URL = "https://getinksights.co.uk/solutions";

const measures = [
  {
    name: "Visibility",
    score: 78,
    icon: Search,
    headline: "Being found by the right clients",
    summary:
      "Local search, Maps and public profiles decide whether nearby clients ever see the studio. Strong visibility with weak bookings usually means the constraint sits further down the journey.",
    looksAt: ["Search position and local discovery", "Profile-to-site movement", "Relevance of the traffic arriving", "Consistency of local signals"],
    symptoms: ["Weak Google visibility", "Traffic that does not match your preferred work", "Strong portfolio, quiet enquiry inbox"],
    route: "/offers/72-hour-visibility-fix",
    cta: "See the Visibility Fix",
  },
  {
    name: "Conversion",
    score: 42,
    icon: Target,
    headline: "Enquiries becoming bookings",
    summary:
      "Demand exists, but vague intake, slow responses or unclear next steps create leakage between interest and deposit. More traffic cannot replace bookings lost here.",
    looksAt: ["Enquiry volume and quality", "Response path and response time", "Qualification and deposit movement", "Enquiry-to-booking rate"],
    symptoms: ["High enquiry volume, low booking rate", "Repeated questions in DMs", "No clear response-time expectation"],
    route: "/offers/studio-intelligence-audit",
    cta: "Explore the £395 audit",
  },
  {
    name: "Capacity",
    score: 71,
    icon: CalendarCheck2,
    headline: "Artist time producing revenue",
    summary:
      "Diary gaps, cancellations, pricing and artist mix decide how much revenue each chair can produce. A full diary is not the same as a profitable diary.",
    looksAt: ["Available versus booked artist time", "Diary gaps and cancellation patterns", "Project mix and average value", "Unused sellable hours"],
    symptoms: ["Gaps between appointments", "Last-minute filling of the diary", "No consistent capacity baseline"],
    route: "/offers/studio-intelligence-audit",
    cta: "Explore the £395 audit",
  },
  {
    name: "Retention",
    score: 55,
    icon: UsersRound,
    headline: "Clients coming back",
    summary:
      "Repeat projects, rebooking, referrals and reactivation are the cheapest demand a studio owns. Measured properly, they show whether growth compounds or resets every month.",
    looksAt: ["Repeat-booking rate", "Reactivation of dormant clients", "Review and referral behaviour", "Whether the relationship continues after checkout"],
    symptoms: ["Low repeat-booking rate", "Dormant client lists", "Inconsistent review or referral requests"],
    route: "/offers/booking-retention-engine",
    cta: "Build the return path",
  },
] as const;

const constraints = [
  {
    icon: Search,
    title: "Google visibility",
    summary: "The studio is difficult to discover or weakly positioned when people search locally.",
    check: "Search position, Maps presence and local signal consistency.",
  },
  {
    icon: Eye,
    title: "Portfolio trust",
    summary: "Strong work is present, but the proof is scattered or leaves booking questions unanswered.",
    check: "Healed work, reviews, policies and artist fit, sequenced clearly.",
  },
  {
    icon: MousePointer2,
    title: "Enquiry quality",
    summary: "The booking route is vague, slow or asks for too little information to qualify the project.",
    check: "One prominent route, structured intake and immediate confirmation.",
  },
  {
    icon: ShieldCheck,
    title: "Deposit control",
    summary: "Qualified requests cool before a deposit protects the appointment.",
    check: "Qualification, deposit, confirmation and reminders as one flow.",
  },
  {
    icon: CalendarX2,
    title: "Cancellation protection",
    summary: "Late cancellations and no-shows turn booked time back into empty chairs.",
    check: "Notice periods, reminder timing and refill process for freed slots.",
  },
  {
    icon: CalendarCheck2,
    title: "Diary capacity",
    summary: "Available artist time is not filled with the right projects at the right value.",
    check: "Booked versus available hours, project mix and utilisation baseline.",
  },
  {
    icon: Star,
    title: "Review and retention",
    summary: "The relationship ends at checkout instead of becoming repeat work and referrals.",
    check: "Aftercare, review, rebooking and reactivation touchpoints.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Owner visibility",
    summary: "Reporting shows totals but not the conditions producing them or the constraint worth fixing next.",
    check: "Client volume, transaction value, frequency and source attribution.",
  },
] as const;

const entryPoints = [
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
      ["Time", "Three working days after payment, complete intake and required access"],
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

const faqs = [
  [
    "What does a diagnosis actually look at?",
    "Four connected measures — visibility, conversion, capacity and retention — plus the revenue conditions behind them. The aim is to find the first material point where demand, time or value is being lost, not to score everything for its own sake.",
  ],
  [
    "Why not just get more enquiries?",
    "More traffic is not automatically the answer. If enquiries are leaking before deposit, or diaries are full of the wrong work, extra demand makes the real constraint more expensive. Diagnosis establishes which problem is commercially material first.",
  ],
  [
    "Are the scores on this page real?",
    "No. The scores in the interactive model are made up to explain the method. They are not a live scan, a benchmark or a client result, and they are labelled as illustrative inside the component.",
  ],
  [
    "What evidence do you use?",
    "Public evidence such as search visibility, profiles and the booking journey, plus the operating figures a studio can already access. Observed data, estimates and unknowns are kept clearly distinguished; missing figures are labelled, never invented.",
  ],
  [
    "What happens after the constraint is identified?",
    "You choose the smallest useful next step: fix a known visibility problem, commission the full audit, or implement one evidenced priority through a separately scoped programme. Nothing enrols you automatically.",
  ],
  [
    "Who is this built for?",
    "Established UK tattoo studios, typically with three or more artists and an owner who can act on the findings. It is not generic small-business marketing, and smaller studios can enquire about fit.",
  ],
] as const;

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () => ({
    meta: [
      { title: "Tattoo Studio Growth Solutions UK | INKSIGHTS" },
      { name: "description", content: "Find the right tattoo studio growth solution for visibility, enquiry conversion, capacity, retention or revenue control." },
      { property: "og:title", content: "Tattoo Studio Growth Solutions UK | INKSIGHTS" },
      { property: "og:description", content: "Start with the constraint. Choose the smallest practical intervention for the studio's actual problem." },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

function MeasureSelector() {
  const [active, setActive] = useState(0);
  const measure = measures[active];
  const ActiveIcon = measure.icon;

  return (
    <div className="glow-card rounded-3xl border border-border bg-ink p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Studio signal model</p>
          <h3 className="mt-2 font-display text-2xl font-black text-ice">Four measures. One constraint worth fixing first.</h3>
        </div>
        <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1.5 text-xs font-bold text-mint">
          Illustrative example
        </span>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Made-up scores to explain the method. This is not a live scan, benchmark or client result. Select a measure to see what
        the diagnosis looks for.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
        <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {measures.map((item, index) => {
            const Icon = item.icon;
            const selected = index === active;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={selected}
                className={`min-h-11 rounded-2xl border p-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint ${
                  selected ? "border-mint/60 bg-mint/5" : "border-border bg-ink-deep hover:border-mint/40"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-display text-lg font-black text-ice">
                    <Icon className="h-5 w-5 text-mint" aria-hidden="true" />
                    {item.name}
                  </span>
                  <span className="num-display font-display text-2xl font-black text-mint">
                    {item.score}
                    <small className="num-unit text-xs font-bold text-muted-foreground">/100</small>
                  </span>
                </span>
                <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-ink">
                  <span
                    className="signal-bar-fill block h-full rounded-full"
                    style={{ "--signal-score": `${item.score}%`, "--signal-delay": `${index * 120}ms` } as CSSProperties}
                  />
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-muted-foreground">{item.headline}</span>
              </button>
            );
          })}
        </div>

        <div key={measure.name} className="signal-detail-enter rounded-2xl border border-border bg-ink-deep p-6 md:p-8" aria-live="polite">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mint">
            <ActiveIcon className="h-4 w-4" aria-hidden="true" /> {measure.name}
          </p>
          <h3 className="mt-3 font-display text-3xl font-black text-ice">{measure.headline}</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{measure.summary}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-base font-black text-ice">What we look at</h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {measure.looksAt.map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-base font-black text-ice">Common symptoms</h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {measure.symptoms.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-mint" aria-hidden="true">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={measure.route}
            className="group mt-7 inline-flex min-h-11 items-center gap-2 font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint"
          >
            {measure.cta}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

function SolutionsPage() {
  return (
    <PublicShell>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Tattoo studio growth solutions",
        url: CANONICAL_URL,
        description: "Growth and commercial solutions for UK tattoo studios organised around the constraint being experienced.",
      }} />

      <PageHero
        eyebrow="Diagnose"
        title={<>Find the problem worth fixing first.</>}
        description={<>INKSIGHTS diagnoses the commercial system first, then routes the studio to the smallest useful intervention. Built for established UK studios with 3+ artists — not generic small-business marketing.</>}
      >
        <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
        <a href="/offers/studio-intelligence-audit" className="inline-flex min-h-12 items-center border-b-2 border-mint/40 pb-0.5 font-bold text-mint-soft transition hover:border-mint-soft">
          See the £395 audit
        </a>
      </PageHero>

      {/* How diagnosis proceeds */}
      <section className="border-b border-border bg-ink-deep" aria-label="How diagnosis proceeds">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-16">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["01", "Start with the symptom", "Choose the problem the owner can actually observe: weak discovery, poor conversion, unused capacity, low return or unclear revenue."],
              ["02", "Check the signal", "Use the relevant diagnostic or operating data to determine whether that symptom is commercially material."],
              ["03", "Choose the smallest next step", "Only move into a paid intervention when the evidence justifies it; otherwise keep measuring or fix the basic operating issue first."],
            ].map(([number, title, text], index) => (
              <Reveal key={number} delay={index * 80} className="h-full">
                <article className="glow-card h-full rounded-3xl border border-border bg-ink p-6 md:p-8">
                  <p className="font-mono text-xs font-bold text-mint">{number}</p>
                  <h2 className="mt-4 font-display text-xl font-black text-ice">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Four measures: this page owns the deep explanation */}
      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What INKSIGHTS measures"
              title="Your revenue is an output. We look at the system creating it."
              description="Visibility, conversion, capacity and retention affect each other. The diagnosis ranks them by evidence, impact and effort — so the studio fixes the constraint, not the loudest symptom."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-10">
              <MeasureSelector />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leakage map */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Revenue leakage map"
              title="Where does momentum disappear?"
              description="Follow one client from search to return. At each stage, demand, time or value can leak — the diagnosis finds the first material leak, because fixing a later stage cannot recover what was lost earlier."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-10">
              <RevenueLeakageMap />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-6 grid gap-5 md:grid-cols-4">
              {[
                ["Diagnose", "Map the studio's demand, booking and revenue conditions."],
                ["Baseline", "Separate measured data from assumptions and missing information."],
                ["Intervene", "Apply the smallest useful correction that addresses the constraint."],
                ["Verify", "Measure the change before recommending a larger system."],
              ].map(([title, text], index) => (
                <article key={title} className="glow-card rounded-3xl border border-border bg-ink-deep p-6">
                  <p className="font-display text-3xl font-black text-mint">{`0${index + 1}`}</p>
                  <h3 className="mt-4 font-display text-lg font-black text-ice">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Eight constraints */}
      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Common studio constraints"
              title="The same revenue total can hide very different problems."
              description="Treating every problem as a traffic problem wastes time and money. These are the eight constraints the diagnosis distinguishes — each with a different signal to check before action is recommended."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {constraints.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(index % 4) * 70} className="h-full">
                  <article className="glow-card flex h-full flex-col rounded-3xl border border-border bg-ink p-6 md:p-8">
                    <Icon className="h-7 w-7 text-mint" aria-hidden="true" />
                    <h3 className="mt-5 font-display text-xl font-black text-ice">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                    <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                      <strong className="text-ice">Checked:</strong> {item.check}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={100}>
            <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
              INKSIGHTS is building a proprietary dataset covering the conditions that shape tattoo-studio performance: visibility,
              enquiries, bookings, capacity, cancellations, transaction value, retention and market signals.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What happens next */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What happens next"
              title="Diagnosis first. Then the smallest useful step."
              description="Start small and go deeper only when the evidence calls for it. You can stop after the free check, choose a focused fix, or move directly to a structured audit."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {entryPoints.map((route, index) => (
              <Reveal key={route.title} delay={index * 80} className="h-full">
                <article className={`glow-card flex h-full flex-col rounded-3xl border p-7 md:p-8 ${route.featured ? "border-mint/60 bg-mint/5" : "border-border bg-ink-deep"}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{route.step}</p>
                  <h3 className="mt-3 font-display text-2xl font-black text-ice">{route.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{route.audience}</p>
                  <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                    {route.meta.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[64px_1fr] gap-3">
                        <dt className="font-bold text-ice">{label}</dt>
                        <dd className="text-muted-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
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
          <Reveal delay={120}>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl border border-dashed border-border px-6 py-5 leading-relaxed text-muted-foreground">
              <span>
                <strong className="text-ice">After diagnosis:</strong> implementation through the Primary Constraint Programme, and
                ongoing monitoring with Visibility Watch (£99/month), are scoped separately once a priority is evidenced.
              </span>
              <a href="/offers" className="inline-flex min-h-11 items-center font-bold text-mint-soft hover:text-mint">
                Compare all services →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Before you start" title="Questions about the diagnosis." />
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="glow-card rounded-2xl border border-border bg-ink p-5 open:border-mint/50">
                <summary className="flex min-h-11 cursor-pointer list-none items-center font-display text-lg font-bold text-ice [&::-webkit-details-marker]:hidden">
                  {question}
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink-deep">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-6 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">Start with evidence</p>
            <h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-6xl">
              Start with your studio's actual constraint.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Start with a free estimate based on your figures. If the opportunity needs investigation, the £395 audit provides
              the structured review and 90-day plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
              <a
                href="/offers/studio-intelligence-audit"
                className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint"
              >
                Explore the £395 audit
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
