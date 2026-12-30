import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  GraduationCap,
  Handshake,
  MonitorSmartphone,
  Package,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  JsonLd,
  PageHero,
  PrimaryButton,
  PublicShell,
  SecondaryButton,
  SectionHeading,
} from "@/components/public-site";
import { Reveal } from "@/components/interactive-home";

const CANONICAL_URL = "https://getinksights.co.uk/industry";
const PARTNERSHIP_HREF = "/contact?topic=partnership";

export const Route = createFileRoute("/industry")({
  component: IndustryPage,
  head: () => ({
    meta: [
      { title: "Industry Partners | INKSIGHTS" },
      {
        name: "description",
        content:
          "Partnership conversations for suppliers, software providers, educators, events and professional services serving UK tattoo studios — diagnosis-first, evidence-labelled and independent.",
      },
      { property: "og:title", content: "Industry Partners | INKSIGHTS" },
      {
        property: "og:description",
        content:
          "Work with INKSIGHTS to help UK tattoo studios understand their numbers and constraints before fixing the wrong problem.",
      },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

const partnerTypes = [
  {
    icon: Package,
    title: "Suppliers",
    text: "Ink, needle, furniture and consumables brands whose products studios buy repeatedly — and whose value depends on the studio being busy enough to use them.",
  },
  {
    icon: MonitorSmartphone,
    title: "Software providers",
    text: "Booking, payments, CRM and studio-management tools. INKSIGHTS diagnosis shows where a studio's process breaks before software is asked to fix it.",
  },
  {
    icon: GraduationCap,
    title: "Educators & mentors",
    text: "Training providers and business educators who want their teaching aimed at the constraint a studio actually has, not a generic syllabus.",
  },
  {
    icon: CalendarDays,
    title: "Events & conventions",
    text: "Conventions, expos and meet-ups that want practical, numbers-led sessions for studio owners alongside the art.",
  },
  {
    icon: Scale,
    title: "Accountants, insurers & advisors",
    text: "Professional services already trusted by studios, where a clear view of studio numbers makes your advice easier to act on.",
  },
  {
    icon: Handshake,
    title: "Other industry businesses",
    text: "If you serve UK tattoo studios and think diagnosis-first thinking helps your customers, the conversation is open.",
  },
] as const;

const partnershipShapes = [
  {
    title: "Warm introductions",
    text: "When a studio's diagnosis points at a problem you solve well, an introduction made at the right moment — with the studio's permission — beats a cold pitch.",
  },
  {
    title: "Co-created education",
    text: "Guides, tools and sessions built together, labelled to the same evidence standard as everything INKSIGHTS publishes.",
  },
  {
    title: "Event sessions",
    text: "Practical talks and workshops on studio numbers, enquiries, booking and retention for your audience of studio owners.",
  },
  {
    title: "Embedded free diagnostic",
    text: "The free Studio Growth Check as a starting point inside your own customer journey, so studios arrive at your product knowing their numbers.",
  },
] as const;

const brings = [
  {
    icon: BarChart3,
    title: "Diagnosis before prescription",
    text: "INKSIGHTS helps studios understand visibility, enquiries, booking, capacity and retention before fixing the wrong problem — so recommendations land on the real constraint.",
  },
  {
    icon: ShieldCheck,
    title: "An evidence standard",
    text: "Measured, modelled and illustrative figures are labelled as what they are. Partner content is held to the same standard, which protects your credibility too.",
  },
  {
    icon: Sparkles,
    title: "Studio numbers, in plain English",
    text: "A founder-led view from inside tattoo studios, translated into decisions an owner can act on without an analytics team.",
  },
] as const;

const principles = [
  "Recommendations follow the studio's constraint, not a partner's inventory. If the numbers say a studio does not need something, INKSIGHTS says so.",
  "No pay-to-rank. Partnership never buys a better diagnosis, a higher score or a recommendation the evidence does not support.",
  "Disclosure as standard. Where a partnership exists, studios are told — in the content, not buried in small print.",
  "Studio data stays the studio's. Partner work never trades on a studio's private numbers without that studio's clear permission.",
] as const;

const steps = [
  {
    title: "Start the conversation",
    text: "Tell us who you serve, what you offer studios and where you think diagnosis-first thinking fits. The partnership topic routes it away from studio support.",
  },
  {
    title: "Explore fit honestly",
    text: "A short conversation about audience, timing and what would genuinely help studios. INKSIGHTS is at founding stage and selective — a clear no is better than a vague maybe.",
  },
  {
    title: "Agree something small and specific",
    text: "Any first step is scoped case by case, in writing, before anything is promised to studios. Terms are agreed for that piece of work, not assumed from this page.",
  },
] as const;

const faq = [
  {
    question: "Is INKSIGHTS taking on partners now?",
    answer:
      "INKSIGHTS is at founding stage and selective about partnerships. Conversations are open, and the best early fits are businesses whose offer genuinely helps studios once the real constraint is known.",
  },
  {
    question: "What does a partnership cost, and is there commission?",
    answer:
      "There is no published partnership price list, rate card or standard commission. Anything commercial is agreed case by case, in writing, for a specific piece of work — this page commits neither side to terms.",
  },
  {
    question: "Can we get exclusivity in our category?",
    answer:
      "Exclusivity is not offered as standard and is never implied by a conversation. If it matters to you, raise it early and it will be answered plainly.",
  },
  {
    question: "Will INKSIGHTS recommend our product to studios?",
    answer:
      "Only where a studio's diagnosis supports it. Recommendations follow the studio's constraint and the evidence, not partner inventory, and partnerships are disclosed to studios.",
  },
  {
    question: "We're a studio, not an industry business. Where do we start?",
    answer:
      "Start with the free Studio Growth Check. It takes a few minutes with your own figures and shows where to look first — no partnership needed.",
  },
] as const;

function IndustryPage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Industry Partners | INKSIGHTS",
    url: CANONICAL_URL,
    description:
      "Partnership conversations for suppliers, software providers, educators, events and professional services serving UK tattoo studios.",
    isPartOf: { "@id": "https://getinksights.co.uk/#website" },
    about: { "@id": "https://getinksights.co.uk/#organization" },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <PublicShell>
      <JsonLd data={pageJsonLd} />
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="Industry partners"
        title={<>Help studios fix the right problem first.</>}
        description={
          <>
            INKSIGHTS is growth intelligence for UK tattoo studios: diagnosis of visibility,
            enquiries, booking, capacity and retention before anyone sells a fix. If your business
            serves studios — supplies, software, education, events or professional services —
            partnership starts with that shared starting point.
          </>
        }
      >
        <PrimaryButton href={PARTNERSHIP_HREF}>Start a partnership conversation</PrimaryButton>
        <SecondaryButton href="/solutions">See what we diagnose</SecondaryButton>
      </PageHero>

      {/* Honest stage framing */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-16">
          <Reveal>
            <div className="glow-card rounded-[32px] border border-mint/30 bg-ink-deep p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">
                Where INKSIGHTS is
              </p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-ice md:text-lg">
                INKSIGHTS is early-stage and founder-led. Partnerships are selective, built one
                relationship at a time, and judged on whether they help studios make better
                decisions. No audience figures are claimed here because none are needed to start an
                honest conversation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Who this is for"
              title="Businesses that serve tattoo studios."
              description="If your customers are studio owners, a studio that understands its numbers is a better customer: clearer about what it needs, and able to tell whether it worked."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnerTypes.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} className="h-full" delay={index * 60}>
                <article className="glow-card h-full rounded-[32px] border border-border bg-ink p-8">
                  <Icon className="h-7 w-7 text-mint" aria-hidden="true" />
                  <h2 className="mt-5 font-display text-xl font-black text-ice">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What partnership can look like */}
      <section className="border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What partnership can look like"
              title="Conversation starters, not a programme."
              description="These are shapes a first piece of work could take. Nothing here is a committed programme, a price or a promise — scope and terms are agreed case by case before anything reaches a studio."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {partnershipShapes.map(({ title, text }, index) => (
              <Reveal key={title} className="h-full" delay={index * 60}>
                <article className="glow-card h-full rounded-[32px] border border-border bg-ink-deep p-8">
                  <p className="num-display font-display text-sm font-black text-mint">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-black text-ice">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What INKSIGHTS brings */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What INKSIGHTS brings"
              title="The diagnosis layer studios are missing."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {brings.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} className="h-full" delay={index * 60}>
                <article className="glow-card h-full rounded-[32px] border border-border bg-ink p-8">
                  <Icon className="h-7 w-7 text-mint" aria-hidden="true" />
                  <h2 className="mt-5 font-display text-xl font-black text-ice">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              See the studio journey partners plug into:{" "}
              <a href="/solutions" className="font-bold text-mint hover:text-mint-soft">
                what we diagnose
              </a>
              , the{" "}
              <a href="/studio-growth-check" className="font-bold text-mint hover:text-mint-soft">
                free Studio Growth Check
              </a>{" "}
              and the{" "}
              <a href="/research-methodology" className="font-bold text-mint hover:text-mint-soft">
                research methodology
              </a>{" "}
              behind the evidence standard.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Independence principles */}
      <section className="border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Independence principles"
                title="Partnership never buys the diagnosis."
                description="Studios trust INKSIGHTS because the numbers lead. These principles are what make a partnership worth having — and they are not negotiable per deal."
              />
            </Reveal>
            <Reveal delay={80}>
              <ul className="space-y-4">
                {principles.map((principle) => (
                  <li
                    key={principle}
                    className="glow-card flex gap-4 rounded-[32px] border border-border bg-ink-deep p-6 md:p-7"
                  >
                    <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-mint" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                      {principle}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="What happens next" title="Three steps, no hard sell." />
          </Reveal>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(({ title, text }, index) => (
              <Reveal key={title} className="h-full" delay={index * 60}>
                <li className="glow-card h-full rounded-[32px] border border-border bg-ink p-8">
                  <p className="num-display font-display text-3xl font-black text-mint">
                    {index + 1}
                  </p>
                  <h2 className="mt-4 font-display text-xl font-black text-ice">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border bg-ink">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Partnership, answered plainly." />
          </Reveal>
          <div className="mt-10 space-y-4">
            {faq.map(({ question, answer }) => (
              <details
                key={question}
                className="glow-card rounded-[32px] border border-border bg-ink-deep p-6 open:border-mint/50 md:p-7"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center font-display text-lg font-bold text-ice [&::-webkit-details-marker]:hidden">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="brand-dark relative overflow-hidden border-t border-border bg-ink-deep">
        <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-5 py-16 text-center sm:px-6 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">
              Industry partners
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-balance font-display text-4xl font-black text-ice md:text-6xl">
              Serve studios? Start with their numbers.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Tell us who you serve and where diagnosis-first thinking fits. If there is a genuine
              overlap, we will scope something small and specific together.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <PrimaryButton href={PARTNERSHIP_HREF}>
                Start a partnership conversation
              </PrimaryButton>
              <SecondaryButton href="/studio-growth-check">
                See the free Growth Check
              </SecondaryButton>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Prefer email?{" "}
              <a
                href="mailto:contact@getinksights.co.uk?subject=Industry%20enquiry"
                className="inline-flex min-h-11 items-center gap-1 font-bold text-mint hover:text-mint-soft"
              >
                contact@getinksights.co.uk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
