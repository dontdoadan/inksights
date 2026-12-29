import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/interactive-home";
import { FormattedNumber, JsonLd, PageHero, PrimaryButton, PublicShell, SectionHeading } from "@/components/public-site";
import { publicOffers } from "@/lib/offer-data";

const CANONICAL_URL = "https://getinksights.co.uk/offers";

export const Route = createFileRoute("/offers/")({
  component: OffersPage,
  head: () => ({
    meta: [
      { title: "Tattoo Studio Growth Services | INKSIGHTS" },
      { name: "description", content: "Compare the free Growth Check, £249 Visibility Fix, £395 Studio Intelligence Audit, scoped implementation and £99/month Visibility Watch for UK studios." },
      { property: "og:title", content: "Tattoo Studio Growth Services | INKSIGHTS" },
      { property: "og:description", content: "Start with diagnosis, then use the smallest practical intervention for the studio's actual constraint." },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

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

const comparison = [
  ["Price", "Free", "£249 one-off", "£395 founding place — five places, no VAT added, then £595"],
  ["Time", "A few minutes; result immediately", "Three working days after payment, complete intake and required access", "PDF report within five working days of payment and complete intake; findings session offered within the next five working days"],
  ["What you get", "An opportunity estimate from your figures and the smallest useful next step", "Profile, local-visibility and booking-route review with exact corrections and follow-up", "Evidence-led PDF report, top three priorities, 90-day action plan and a 45–60 minute findings session"],
  ["Best for", "Studios that do not yet know which problem matters most", "Studios with a clear public-visibility or booking-route problem", "Studios that want the full picture before spending on marketing, software or expansion"],
] as const;

const afterDiagnosis = [
  {
    slug: "primary-constraint-programme",
    label: "Implement",
    note: "Put one evidenced priority into practice. Scope, price, responsibilities and measures are agreed in writing before work starts.",
  },
  {
    slug: "visibility-watch",
    label: "Monitor · £99/month",
    note: "Watch agreed public-visibility signals after a baseline is established, with prioritised actions when something needs attention.",
  },
] as const;

const scopedHelp = ["revenue-audit", "booking-retention-engine", "founding-studio-pilot"] as const;

const faqs = [
  ["Where should most studios start?", "With the free Studio Growth Check if the constraint is unclear, or the £395 Studio Intelligence Audit if you want an evidence-led diagnosis before committing to a larger change. A clear visibility or booking-route problem may suit the £249 fix directly."],
  ["How do the £249 fix and the £395 audit differ?", "The fix corrects a known public-facing problem within a tight scope. The audit investigates visibility, competitors, the booking journey and available commercial signals, then prioritises what to address first."],
  ["What does the founding audit price mean?", "The audit is £395 for five founding places, with no VAT added. The standard price after those places is £595. The scope and delivery terms are set out on the audit page."],
  ["Is implementation included in any entry point?", "No. The free check estimates, the fix corrects a defined visibility scope, and the audit diagnoses and plans. Wider implementation is scoped separately through the Primary Constraint Programme."],
  ["Does the Visibility Fix include monthly monitoring?", "No. The £249 fix is one-off. Visibility Watch is the separate £99/month monitoring service, and neither automatically enrols you in the other."],
  ["What if none of these fits yet?", "Do nothing yet, or use the free check to improve the evidence first. Where a studio lacks decision-maker access, implementation capacity or a commercially material problem, a smaller practical action can be the correct route."],
] as const;

function ScopedOfferLink({ slug }: { slug: string }) {
  const offer = publicOffers.find((item) => item.slug === slug);
  if (!offer) return null;
  return (
    <a
      href={`/offers/${offer.slug}`}
      className="glow-card group flex min-h-11 flex-col rounded-2xl border border-border bg-ink-deep p-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
    >
      <span className="flex flex-wrap items-start justify-between gap-3">
        <span className="font-display text-lg font-black text-ice">{offer.name}</span>
        <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-bold text-mint"><FormattedNumber value={offer.price} /></span>
      </span>
      <span className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{offer.summary}</span>
      <span className="mt-5 inline-flex items-center gap-2 font-bold text-mint">
        Review complete scope <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </a>
  );
}

function OffersPage() {
  return (
    <PublicShell>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "INKSIGHTS tattoo studio growth services",
        url: CANONICAL_URL,
        hasPart: publicOffers.map((offer) => ({ "@type": "Service", name: offer.name, url: `${CANONICAL_URL}/${offer.slug}` })),
      }} />

      <PageHero
        eyebrow="Services"
        title={<>Choose the help your studio needs next.</>}
        description={<>Start with diagnosis, then use the smallest practical intervention for the studio's actual constraint. Three ways in — pick the one that matches your question.</>}
      >
        <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
        <a href="#compare" className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint">
          Compare the three entry points
        </a>
      </PageHero>

      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Your next step"
              title="Which stage are you at?"
              description="Start small. Go deeper only when the evidence calls for it. You can stop after the free check, choose a focused fix, or move directly to a structured audit."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {entryPoints.map((route, index) => (
              <Reveal key={route.href} delay={index * 80} className="h-full">
                <article className={`glow-card flex h-full flex-col rounded-3xl border p-7 md:p-8 ${route.featured ? "border-mint/60 bg-mint/5" : "border-border bg-ink"}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{route.step}</p>
                  <h3 className="mt-3 font-display text-2xl font-black text-ice">{route.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{route.audience}</p>
                  <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                    {route.meta.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[64px_1fr] gap-3">
                        <dt className="font-bold text-ice">{label}</dt>
                        <dd className="text-muted-foreground">{label === "Price" ? <FormattedNumber value={value} /> : value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto pt-7">
                    {route.featured ? (
                      <PrimaryButton href={route.href}>{route.cta}</PrimaryButton>
                    ) : (
                      <a href={route.href} className="outline-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 font-bold text-ice transition hover:border-mint hover:text-mint">
                        {route.cta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="scroll-mt-24 border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Compare"
              title="The three entry points, side by side."
              description="Same question, three depths of answer. Implementation and monitoring come after diagnosis, not instead of it."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-ink-deep">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <caption className="sr-only">Comparison of the free Studio Growth Check, the £249 72-Hour Visibility Fix and the £395 Studio Intelligence Audit</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="p-5 font-display text-base font-black text-ice"><span className="sr-only">Criterion</span></th>
                    <th scope="col" className="p-5 font-display text-base font-black text-ice">Studio Growth Check</th>
                    <th scope="col" className="p-5 font-display text-base font-black text-ice">72-Hour Visibility Fix</th>
                    <th scope="col" className="p-5 font-display text-base font-black text-ice">Studio Intelligence Audit</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([label, free, fix, audit]) => (
                    <tr key={label} className="border-b border-border/60 align-top last:border-b-0">
                      <th scope="row" className="p-5 font-bold text-ice">{label}</th>
                      <td className="p-5 leading-relaxed text-muted-foreground">{label === "Price" ? <FormattedNumber value={free} /> : free}</td>
                      <td className="p-5 leading-relaxed text-muted-foreground">{label === "Price" ? <FormattedNumber value={fix} /> : fix}</td>
                      <td className="p-5 leading-relaxed text-muted-foreground">{label === "Price" ? <FormattedNumber value={audit} /> : audit}</td>
                    </tr>
                  ))}
                  <tr className="align-top">
                    <th scope="row" className="p-5 font-bold text-ice">Next step</th>
                    <td className="p-5"><a href="/studio-growth-check" className="inline-flex min-h-11 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint">Run the free Growth Check</a></td>
                    <td className="p-5"><a href="/offers/72-hour-visibility-fix" className="inline-flex min-h-11 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint">See the Visibility Fix</a></td>
                    <td className="p-5"><a href="/offers/studio-intelligence-audit" className="inline-flex min-h-11 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint">Explore the £395 audit</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="After diagnosis"
              title="Implementation and monitoring are scoped next steps."
              description="Once a priority is evidenced, agree the work and the measures before anything starts. These routes are not parallel entry points."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {afterDiagnosis.map(({ slug, label, note }, index) => {
              const offer = publicOffers.find((item) => item.slug === slug);
              if (!offer) return null;
              return (
                <Reveal key={slug} delay={index * 80} className="h-full">
                  <a href={`/offers/${offer.slug}`} className="glow-card group flex h-full flex-col rounded-3xl border border-dashed border-border bg-ink p-7 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint md:p-8">
                    <span className="flex flex-wrap items-start justify-between gap-3">
                      <span>
                        <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
                        <span className="mt-2 block font-display text-2xl font-black text-ice">{offer.name}</span>
                      </span>
                      <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-bold text-mint"><FormattedNumber value={offer.price} /></span>
                    </span>
                    <span className="mt-4 flex-1 leading-relaxed text-muted-foreground">{note}</span>
                    <span className="mt-6 inline-flex items-center gap-2 font-bold text-mint">
                      Review complete scope <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <h3 className="mt-12 font-display text-xl font-black text-ice">Scoped help for wider questions</h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
              Where locations, data or questions fall outside the standard routes, these separately scoped services remain available. Each states its scope, price basis and commitment before you commit.
            </p>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {scopedHelp.map((slug, index) => (
              <Reveal key={slug} delay={index * 80} className="h-full">
                <ScopedOfferLink slug={slug} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Before you choose" title="Questions about the routes." />
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="glow-card rounded-2xl border border-border bg-ink-deep p-5 open:border-mint/50">
                <summary className="flex min-h-11 cursor-pointer list-none items-center font-display text-lg font-bold text-ice [&::-webkit-details-marker]:hidden">{question}</summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
            Every route states its scope, inclusions, exclusions and terms on its own page before you commit. Nothing here guarantees rankings, enquiries, bookings or revenue.
          </p>
        </div>
      </section>

      <section className="bg-ink-deep">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">Start with evidence</p>
            <h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-6xl">Stop guessing where the growth is.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Start with a free estimate based on your figures. If the opportunity needs investigation, the £395 audit provides the structured review and 90-day plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
              <a href="/offers/studio-intelligence-audit" className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint">
                Explore the £395 audit
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
