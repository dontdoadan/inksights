import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FlaskConical,
  Gauge,
  ShieldCheck,
  Workflow,
  XCircle,
} from "lucide-react";
import { Reveal } from "@/components/interactive-home";
import {
  CtaSection,
  JsonLd,
  PageHero,
  PrimaryButton,
  PublicShell,
  SecondaryButton,
  SectionHeading,
} from "@/components/public-site";

const CANONICAL_URL = "https://getinksights.co.uk/about";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About INKSIGHTS | Tattoo Studio Intelligence" },
      {
        name: "description",
        content:
          "Why INKSIGHTS is building growth intelligence, diagnostics and commercial systems specifically for UK tattoo studios.",
      },
      { property: "og:title", content: "About INKSIGHTS | Tattoo Studio Intelligence" },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

const principles = [
  {
    icon: Eye,
    title: "Evidence over theatre",
    description:
      "Demonstrations are labelled. Estimates stay estimates. Unknown data stays unknown rather than being dressed up as a result.",
  },
  {
    icon: Workflow,
    title: "Workflow before software",
    description:
      "A booking platform cannot repair unclear ownership, weak policies or a broken enquiry journey. Map the process first.",
  },
  {
    icon: ShieldCheck,
    title: "Automation with boundaries",
    description:
      "Human escalation, consent, validation and stop controls are part of the system, especially where unusual or sensitive situations arise.",
  },
  {
    icon: CheckCircle2,
    title: "Smallest useful intervention",
    description:
      "A studio with one material problem should not be sold an oversized engagement. Scope expands only when evidence justifies it.",
  },
] as const;

const evidenceLabels = [
  {
    label: "Measured",
    title: "Counted from real studio data",
    description:
      "Figures taken from the studio's own records or directly observed public signals. The source and period are stated, so the number can be checked.",
  },
  {
    label: "Modelled",
    title: "Calculated from stated assumptions",
    description:
      "Estimates built from your figures and explicit assumptions — like the free Growth Check. Useful for deciding what to investigate; never presented as a result.",
  },
  {
    label: "Illustrative",
    title: "Made up to explain the method",
    description:
      "Example scores, sample reports and demonstration data. Always labelled inside the component, never passed off as a client outcome or a live scan.",
  },
] as const;

const entryPoints = [
  {
    step: "Start here · Free",
    title: "Studio Growth Check",
    audience:
      "For owners who want a first read on where the room to improve might be, using their own monthly figures.",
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
    audience:
      "For studios where the problem is already clear: public visibility or an unclear booking route.",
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
    audience:
      "For owners who want the whole picture before spending on marketing, software or expansion.",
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
    "Who is INKSIGHTS for?",
    "Established UK tattoo studios, typically with three or more artists and an owner who can act on the findings. Smaller studios and other tattoo businesses can enquire about fit — scope is considered separately.",
  ],
  [
    "Is INKSIGHTS a marketing agency?",
    "No. INKSIGHTS is a diagnostic and commercial-intelligence layer for tattoo studios. It finds the first material constraint across visibility, conversion, capacity and retention before recommending where money or effort should go.",
  ],
  [
    "Do you guarantee bookings or revenue?",
    "No. There are no guaranteed rankings, bookings or revenue outcomes. Estimates are labelled as estimates, and genuine client outcomes will only be published with permission and enough measurement context to make the claim credible.",
  ],
  [
    "How do the founding audit places work?",
    "Five founding places at £395, no VAT added, then £595 standard. Founding places are confirmed by enquiry first — no payment is taken on the website. You receive the written findings within five working days of complete intake, then a 60-minute findings session.",
  ],
  [
    "Where should a studio start?",
    "With the free Studio Growth Check. It uses your monthly figures to estimate where the opportunity might be and names the smallest useful next step. If the problem is already clear, the £249 Visibility Fix or the £395 audit may fit better.",
  ],
] as const;

function AboutPage() {
  return (
    <PublicShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About INKSIGHTS",
          url: CANONICAL_URL,
          mainEntity: {
            "@type": "Organization",
            "@id": "https://getinksights.co.uk/#organization",
            name: "INKSIGHTS",
            alternateName: "INKSIGHTS — Growth Intelligence for UK Tattoo Studios",
            url: "https://getinksights.co.uk/",
            logo: "https://getinksights.co.uk/brand/logo-v3/primary-dark.svg",
            areaServed: { "@type": "Country", name: "United Kingdom" },
            description:
              "Growth intelligence and commercial systems designed specifically for UK tattoo studios.",
            founder: { "@type": "Person", name: "Daniel Hughes" },
          },
        }}
      />

      <PageHero
        eyebrow="Built around tattoo studios"
        title={<>A tattoo studio is not a generic appointment business.</>}
        description={
          <>
            Custom projects have a different commercial journey: style and portfolio create trust,
            enquiries need qualification, deposits protect valuable artist time, multi-session work
            spans months and the relationship can continue long after the first appointment.
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
          <a
            href="/offers/studio-intelligence-audit"
            className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint"
          >
            Explore the £395 audit
          </a>
        </div>
      </PageHero>

      {/* Why INKSIGHTS exists + founder */}
      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Why INKSIGHTS exists"
              title="The commercial system behind the artwork matters."
              description="INKSIGHTS was started from inside tattooing with a simple premise: studio owners need decisions based on the economics and workflow of tattooing, not generic advice copied from unrelated service businesses."
            />
            <div className="mt-7 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                That means looking at the full path from local discovery and portfolio trust through
                enquiry, booking, deposits, artist capacity, attendance, revenue and client return.
              </p>
              <p>
                Industry experience provides useful context. It does not make a recommendation
                automatically correct. The aim is to combine that context with measurable data,
                transparent assumptions and evidence from real studio implementations.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <article className="glow-card rounded-3xl border border-mint/35 bg-gradient-to-br from-ink-elev to-ink p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">The founder</p>
              <h3 className="mt-3 font-display text-3xl font-black text-ice">Daniel Hughes</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Daniel is a tattoo artist who has worked in studios and run his own. He spent two
                years at Tales of Inkspiration and a year at Unit Two, then opened his own studio in
                Sutton for a year — so the diary pressure, deposit conversations and quiet weeks
                INKSIGHTS diagnoses are problems he has sat inside, not just studied.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                INKSIGHTS is early-stage and founder-led. The methodology and working infrastructure
                can be shown now; client outcomes are published only when they are measured,
                permitted and credible.
              </p>
              <dl className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
                {[
                  ["2 years", "Tales of Inkspiration"],
                  ["1 year", "Unit Two"],
                  ["1 year", "Own studio, Sutton"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="num-display font-display text-2xl font-black text-mint">{value}</dd>
                    <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="/contact?topic=partnership"
                className="mt-7 inline-flex min-h-12 items-center gap-2 font-bold text-mint transition hover:text-mint-soft"
              >
                Talk to Daniel <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>
      </section>

      {/* What INKSIGHTS is / is not */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What INKSIGHTS is"
              title="Help for the business decisions behind the artwork."
              description="The role is to help a studio understand where demand, bookings, capacity, retention or revenue is being lost, then decide what deserves attention next."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <article className="glow-card h-full rounded-3xl border border-mint/30 bg-mint/5 p-7 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">INKSIGHTS is</p>
                <ul className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                  {[
                    "A diagnostic and commercial-intelligence layer built around tattoo-studio economics.",
                    "A way to connect visibility, enquiry, booking, capacity, retention and revenue rather than treating them as separate problems.",
                    "A system for turning observations into measurable priorities and bounded interventions.",
                    "A growing studio dataset and evidence base designed to improve future benchmarks and decisions.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={80} className="h-full">
              <article className="glow-card h-full rounded-3xl border border-border bg-ink-deep p-7 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  INKSIGHTS is not
                </p>
                <ul className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                  {[
                    "A generic social-media or SEO agency selling activity before diagnosis.",
                    "A promise that more traffic is always the answer.",
                    "A replacement for the studio's own creative identity, artists or client relationships.",
                    "A source of guaranteed rankings, bookings or revenue outcomes.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="mt-12">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">
                    How a recommendation is produced
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    The public research methodology defines the evidence labels, provenance, benchmark
                    and case-study standards behind this process.
                  </p>
                </div>
                <a
                  href="/research-methodology"
                  className="inline-flex min-h-12 items-center font-bold text-mint transition hover:text-mint-soft"
                >
                  Read the research methodology →
                </a>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["01", "Observe", "Collect the public and operating evidence that is actually available."],
                  ["02", "Baseline", "Separate measured facts, estimates, assumptions and missing information."],
                  ["03", "Diagnose", "Identify the first commercially material constraint rather than listing every weakness."],
                  ["04", "Verify", "Measure the intervention before expanding the scope or claiming an outcome."],
                ].map(([number, title, text]) => (
                  <article key={number} className="glow-card rounded-3xl border border-border bg-ink-deep p-6 md:p-7">
                    <p className="num-display font-display text-2xl font-black text-mint">{number}</p>
                    <h3 className="mt-4 font-display text-lg font-black text-ice">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Evidence standard */}
      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="The evidence standard"
              title="Every number says what kind of number it is."
              description="Trust in this industry is usually asked for, not shown. INKSIGHTS labels its evidence so a studio owner can tell a counted fact from a modelled estimate and a made-up example at a glance."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {evidenceLabels.map((item, index) => (
              <Reveal key={item.label} delay={index * 80} className="h-full">
                <article className="glow-card flex h-full flex-col rounded-3xl border border-border bg-ink p-7 md:p-8">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-mint">
                    {index === 0 ? (
                      <Gauge className="h-4 w-4" aria-hidden="true" />
                    ) : index === 1 ? (
                      <FlaskConical className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                    {item.label}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-black text-ice">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl border border-dashed border-border px-6 py-5 leading-relaxed text-muted-foreground">
              <span>
                <strong className="text-ice">Current stage:</strong> founding systems, controlled
                pilots and verified proof. The proof library shows what can be evidenced now — nothing
                more.
              </span>
              <a
                href="/case-studies"
                className="inline-flex min-h-12 items-center font-bold text-mint-soft transition hover:text-mint"
              >
                Review the proof library →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Operating principles */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Operating principles" title="How trust is earned." />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={(index % 2) * 80} className="h-full">
                <article className="glow-card h-full rounded-3xl border border-border bg-ink-deep p-7 md:p-8">
                  <Icon className="h-7 w-7 text-mint" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-2xl font-black text-ice">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for + entry points */}
      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Who this is for"
              title="Built for owners who can act on the answer."
              description="Established UK tattoo studios — typically three or more artists — where the owner can change the booking route, the diary or the follow-up. It is not generic small-business marketing, and it will not replace your artists, your style or your client relationships. Smaller studios and industry businesses can enquire about fit."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {entryPoints.map((route, index) => (
              <Reveal key={route.title} delay={index * 80} className="h-full">
                <article
                  className={`glow-card flex h-full flex-col rounded-3xl border p-7 md:p-8 ${
                    route.featured ? "border-mint/60 bg-mint/5" : "border-border bg-ink"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {route.step}
                  </p>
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
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Founding audit places are confirmed by enquiry first — no payment is taken on this
              website.{" "}
              <a href="/offers" className="font-bold text-mint-soft transition hover:text-mint">
                Compare all services →
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Before you start" title="Questions about INKSIGHTS." />
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="glow-card rounded-2xl border border-border bg-ink-deep p-5 open:border-mint/50 md:p-6"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center font-display text-lg font-bold text-ice [&::-webkit-details-marker]:hidden">
                  {question}
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Start by finding the constraint."
        description="Run the free Studio Growth Check and use the evidence to decide what the studio actually needs next."
      />
    </PublicShell>
  );
}
