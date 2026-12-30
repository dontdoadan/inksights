import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Database,
  Search,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react";
import {
  CtaSection,
  JsonLd,
  PageHero,
  PrimaryButton,
  PublicShell,
  SectionHeading,
} from "@/components/public-site";

const CANONICAL_URL = "https://getinksights.co.uk/resources";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () => ({
    meta: [
      { title: "Tattoo Studio Growth Tools & Guides | INKSIGHTS" },
      {
        name: "description",
        content:
          "Free tattoo studio growth diagnostics, visibility tools, booking guides, software comparisons and commercial calculators from INKSIGHTS.",
      },
      { property: "og:title", content: "Tattoo Studio Growth Tools & Guides | INKSIGHTS" },
      {
        property: "og:description",
        content: "Practical growth, visibility, pricing and commercial tools for UK tattoo studio owners.",
      },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

type Constraint = "Visibility" | "Conversion" | "Capacity" | "Retention";
type Kind = "tool" | "guide";

type Resource = {
  icon: typeof Search;
  title: string;
  type: string;
  kind: Kind;
  description: string;
  href: string;
  constraints: Constraint[];
  evidence?: string;
};

/* Every resource previously linked from this hub is preserved with its exact
   title and URL. The Studio Visibility Report is an existing live tool that
   was not previously linked from the hub; it is added under Tools. */
const resources: Resource[] = [
  {
    icon: Search,
    title: "Free Studio Growth Check",
    type: "Free diagnostic",
    kind: "tool",
    description:
      "Use your studio figures to estimate opportunities across capacity, enquiries, cancellations and repeat clients. Results are modelled, not verified lost revenue.",
    href: "/studio-growth-check",
    constraints: ["Visibility", "Conversion", "Capacity", "Retention"],
    evidence: "Modelled estimate",
  },
  {
    icon: ShieldCheck,
    title: "Tattoo Studio SEO & Visibility Scorecard",
    type: "15-point diagnostic",
    kind: "tool",
    description:
      "Check Google and local discovery, website indexability, public proof, booking friction and measurement foundations.",
    href: "/tattoo-studio-visibility-scorecard",
    constraints: ["Visibility", "Conversion"],
  },
  {
    icon: Calculator,
    title: "Tattoo Studio Revenue Growth Model",
    type: "Commercial calculator",
    kind: "tool",
    description:
      "Model the effect of client volume, average transaction value and purchase frequency, then stress-test the assumptions.",
    href: "/growth-model",
    constraints: ["Capacity", "Retention"],
    evidence: "Modelled scenario",
  },
  {
    icon: BarChart3,
    title: "Tattoo Studio Pricing Benchmark",
    type: "Pricing benchmark",
    kind: "tool",
    description:
      "Compare studio pricing with UK reference bands and interpret price position alongside booking lead time before changing rates.",
    href: "/pricing-benchmark",
    constraints: ["Conversion", "Capacity"],
    evidence: "UK reference bands",
  },
  {
    icon: Search,
    title: "Tattoo Studio Visibility Report UK",
    type: "Visibility report",
    kind: "tool",
    description:
      "Generate an evidence-led tattoo studio visibility report from website and search observations, without invented rankings, search volume or revenue claims.",
    href: "/studio-visibility-report",
    constraints: ["Visibility"],
    evidence: "Evidence-led",
  },
  {
    icon: Database,
    title: "Greater London Tattoo Pricing & Booking Policy Snapshot 2026",
    type: "Original research",
    kind: "guide",
    description:
      "A transparent pilot dataset of published hourly rates, minimums, full-day rates, deposits and cancellation policies across 15 Greater London studio identities.",
    href: "/research/greater-london-tattoo-pricing-2026",
    constraints: ["Conversion"],
    evidence: "Pilot dataset · 15 studios",
  },
  {
    icon: ShieldCheck,
    title: "INKSIGHTS Research Methodology",
    type: "Methodology",
    kind: "guide",
    description:
      "See the evidence labels, provenance rules, benchmark standards and case-study controls used before INKSIGHTS publishes a claim.",
    href: "/research-methodology",
    constraints: [],
    evidence: "Evidence standard",
  },
  {
    icon: Workflow,
    title: "Tattoo Studio Software Comparison",
    type: "Workflow guide",
    kind: "guide",
    description:
      "Compare booking and studio platforms by enquiry intake, approvals, deposits, consent, communication, reporting and portability.",
    href: "/tattoo-studio-software",
    constraints: ["Conversion", "Retention"],
  },
  {
    icon: Search,
    title: "Tattoo Studio SEO",
    type: "Growth guide",
    kind: "guide",
    description:
      "Understand local-search visibility, website relevance, proof and the conditions that affect whether nearby clients can discover the studio.",
    href: "/tattoo-studio-seo",
    constraints: ["Visibility"],
  },
  {
    icon: Workflow,
    title: "Tattoo Studio Booking",
    type: "Operations guide",
    kind: "guide",
    description:
      "Review the path from enquiry through qualification, deposit, appointment and follow-up without reducing booking to a calendar tool.",
    href: "/tattoo-studio-booking",
    constraints: ["Conversion", "Capacity"],
  },
  {
    icon: BarChart3,
    title: "Tattoo Studio Revenue",
    type: "Commercial guide",
    kind: "guide",
    description:
      "Break studio revenue into client volume, transaction value, frequency, capacity and leakage so the total becomes explainable.",
    href: "/tattoo-studio-revenue",
    constraints: ["Capacity", "Retention"],
  },
  {
    icon: ShieldCheck,
    title: "Tattoo Studio Client Retention",
    type: "Retention guide",
    kind: "guide",
    description:
      "Examine repeat booking, reactivation, referrals and the systems that determine whether the client relationship continues after a session.",
    href: "/tattoo-studio-client-retention",
    constraints: ["Retention"],
  },
  {
    icon: BarChart3,
    title: "How to Grow a Tattoo Studio",
    type: "Growth guide",
    kind: "guide",
    description:
      "Use visibility, conversion, capacity, transaction value and client return to identify the next growth constraint.",
    href: "/tattoo-studio-growth",
    constraints: ["Visibility", "Conversion", "Capacity", "Retention"],
  },
  {
    icon: Search,
    title: "Tattoo Studio Marketing",
    type: "Acquisition guide",
    kind: "guide",
    description:
      "Connect positioning, demand generation, enquiry capture, conversion and retention to measurable studio outcomes.",
    href: "/tattoo-studio-marketing",
    constraints: ["Visibility", "Conversion"],
  },
  {
    icon: Workflow,
    title: "Tattoo Studio Management",
    type: "Management guide",
    kind: "guide",
    description:
      "Build a controllable operating system across enquiries, bookings, artist capacity, revenue and repeat clients.",
    href: "/tattoo-studio-management",
    constraints: ["Capacity", "Retention"],
  },
];

const featured = resources.find((r) => r.href === "/pricing-benchmark")!;

const constraintRoutes: Array<{ constraint: Constraint; problem: string; hrefs: string[] }> = [
  {
    constraint: "Visibility",
    problem: "Not enough of the right clients are finding the studio.",
    hrefs: ["/tattoo-studio-visibility-scorecard", "/tattoo-studio-seo", "/studio-visibility-report"],
  },
  {
    constraint: "Conversion",
    problem: "Enquiries arrive but too few become confirmed, deposit-backed bookings.",
    hrefs: ["/tattoo-studio-booking", "/pricing-benchmark", "/tattoo-studio-marketing"],
  },
  {
    constraint: "Capacity",
    problem: "The diary is full, patchy or priced below what demand would support.",
    hrefs: ["/growth-model", "/tattoo-studio-revenue", "/tattoo-studio-management"],
  },
  {
    constraint: "Retention",
    problem: "Clients come once and the relationship quietly ends after the session.",
    hrefs: ["/tattoo-studio-client-retention", "/tattoo-studio-software", "/growth-model"],
  },
];

type Tab = "all" | "tool" | "guide";
const tabs: Array<{ id: Tab; label: string }> = [
  { id: "all", label: "All resources" },
  { id: "tool", label: "Tools" },
  { id: "guide", label: "Guides" },
];
const allConstraints: Constraint[] = ["Visibility", "Conversion", "Capacity", "Retention"];

function ResourcesPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [constraint, setConstraint] = useState<Constraint | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "tools") setTab("tool");
    if (hash === "guides") setTab("guide");
  }, []);

  const selectTab = (next: Tab) => {
    setTab(next);
    const hash = next === "tool" ? "#tools" : next === "guide" ? "#guides" : "#all";
    window.history.replaceState(null, "", hash);
  };

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    selectTab(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (tab !== "all" && r.kind !== tab) return false;
      if (constraint && !r.constraints.includes(constraint)) return false;
      if (!q) return true;
      const haystack = `${r.title} ${r.type} ${r.description} ${r.constraints.join(" ")}`.toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [tab, query, constraint]);

  const clearFilters = () => {
    setQuery("");
    setConstraint(null);
    selectTab("all");
  };

  const byHref = (href: string) => resources.find((r) => r.href === href)!;

  return (
    <PublicShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "INKSIGHTS resource library",
          url: CANONICAL_URL,
          description: "Tattoo studio growth, visibility, pricing and commercial tools for UK studio owners.",
        }}
      />
      <PageHero
        eyebrow="Resources for UK tattoo studios"
        title={<>Tools that help an owner understand the studio before spending more.</>}
        description={
          <>
            Diagnose performance, test visibility, compare workflows, benchmark pricing and model revenue using tools built for tattoo
            studio owners and operators.
          </>
        }
      >
        <PrimaryButton href="/studio-growth-check">Run the free Studio Growth Check</PrimaryButton>
        <a
          href="#library"
          className="inline-flex min-h-14 items-center justify-center rounded-full border border-border px-8 py-4 font-bold text-ice transition hover:border-mint hover:text-mint"
        >
          Browse tools and guides
        </a>
      </PageHero>

      {/* Start with your problem */}
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading
            eyebrow="Start with your problem"
            title="Which constraint is costing the studio most?"
            description="Pick the pressure you recognise. Each route points at the existing tools and guides built for that constraint — no new promises, just the right starting point."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {constraintRoutes.map((route) => (
              <div
                key={route.constraint}
                className="glow-card flex flex-col rounded-[32px] border border-border bg-ink-deep p-7"
              >
                <h3 className="font-display text-xl font-bold text-ice">{route.constraint}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.problem}</p>
                <ul className="mt-6 space-y-3 border-t border-border pt-5">
                  {route.hrefs.map((href) => {
                    const r = byHref(href);
                    return (
                      <li key={href}>
                        <a
                          href={href}
                          className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-mint hover:text-mint-soft"
                        >
                          {r.title}
                          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setConstraint(route.constraint);
                    document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-bold text-ice transition hover:border-mint hover:text-mint"
                >
                  Filter library: {route.constraint}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured tool */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading eyebrow="Featured tool" title="Benchmark pricing before changing rates." />
          <a
            href={featured.href}
            className="glow-card group mt-10 grid gap-8 rounded-[32px] border border-mint/25 bg-ink p-8 transition hover:border-mint md:grid-cols-[1fr_auto] md:items-center md:p-12"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/10 text-mint">
                  <BarChart3 className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-bold text-muted-foreground">
                  {featured.type}
                </span>
                {featured.evidence ? (
                  <span className="rounded-full border border-mint/30 bg-mint/5 px-3 py-1 text-xs font-bold text-mint">
                    {featured.evidence}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold text-ice md:text-4xl">{featured.title}</h3>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{featured.description}</p>
              <p className="mt-4 text-sm font-semibold text-muted-foreground">
                Helps with: {featured.constraints.join(" · ")}
              </p>
            </div>
            <span className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-mint px-8 py-4 font-bold text-ink-deep transition group-hover:bg-mint-soft">
              Open the benchmark
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {/* Library */}
      <section id="library" className="scroll-mt-24 border-t border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading
            eyebrow="Resource library"
            title="Tools to run, guides to read."
            description="Tools produce a number or a report from your own inputs. Guides explain the system behind a constraint. Research and methodology sit with the guides, labelled for what they are."
          />

          <div
            role="tablist"
            aria-label="Resource type"
            className="mt-10 inline-flex flex-wrap gap-2 rounded-full border border-border bg-ink-deep p-2"
          >
            {tabs.map((t, index) => {
              const count = t.id === "all" ? resources.length : resources.filter((r) => r.kind === t.id).length;
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`resources-tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls="resources-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(t.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition ${
                    selected ? "bg-mint text-ink-deep" : "text-muted-foreground hover:text-ice"
                  }`}
                >
                  {t.label}
                  <span className={selected ? "text-ink-deep/70" : "text-muted-foreground/70"}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block w-full max-w-xl">
              <span className="sr-only">Search resources</span>
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pricing, booking, retention, SEO…"
                className="min-h-14 w-full rounded-full border border-border bg-ink-deep py-4 pl-14 pr-12 text-base text-ice placeholder:text-muted-foreground focus:border-mint focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:text-ice"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              ) : null}
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by constraint">
              {allConstraints.map((c) => {
                const active = constraint === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setConstraint(active ? null : c)}
                    className={`inline-flex min-h-11 items-center rounded-full border px-5 py-2 text-sm font-bold transition ${
                      active
                        ? "border-mint bg-mint/10 text-mint"
                        : "border-border text-muted-foreground hover:border-mint hover:text-ice"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          <p aria-live="polite" className="mt-6 text-sm font-semibold text-muted-foreground">
            Showing {filtered.length} of {resources.length} resources
            {constraint ? ` for ${constraint}` : ""}
            {query.trim() ? ` matching “${query.trim()}”` : ""}.
          </p>

          <div
            role="tabpanel"
            id="resources-panel"
            aria-labelledby={`resources-tab-${tab}`}
            className="mt-8"
          >
            {filtered.length === 0 ? (
              <div className="rounded-[32px] border border-border bg-ink-deep p-10 text-center">
                <h3 className="font-display text-2xl font-bold text-ice">No resources match that combination.</h3>
                <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted-foreground">
                  Try a shorter search, a different constraint, or start with the free Growth Check and let the result
                  point you at the right resource.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex min-h-14 items-center justify-center rounded-full border border-border px-8 py-4 font-bold text-ice transition hover:border-mint hover:text-mint"
                  >
                    Clear search and filters
                  </button>
                  <PrimaryButton href="/studio-growth-check">Run the free Studio Growth Check</PrimaryButton>
                </div>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {filtered.map((resource) => {
                  const Icon = resource.icon;
                  return (
                    <a
                      key={resource.href}
                      href={resource.href}
                      className="glow-card group flex flex-col rounded-[32px] border border-border bg-ink-deep p-7 transition hover:border-mint md:p-8"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint/10 text-mint">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="flex flex-wrap justify-end gap-2">
                          <span className="rounded-full border border-border px-3 py-1 text-xs font-bold text-muted-foreground">
                            {resource.type}
                          </span>
                          {resource.evidence ? (
                            <span className="rounded-full border border-mint/30 bg-mint/5 px-3 py-1 text-xs font-bold text-mint">
                              {resource.evidence}
                            </span>
                          ) : null}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-2xl font-bold text-ice">{resource.title}</h3>
                      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{resource.description}</p>
                      {resource.constraints.length > 0 ? (
                        <p className="mt-5 text-sm font-semibold text-muted-foreground">
                          Helps with: {resource.constraints.join(" · ")}
                        </p>
                      ) : null}
                      <span className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-mint">
                        {resource.kind === "tool" ? "Open tool" : "Read guide"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <SectionHeading
            eyebrow="Editorial standard"
            title="Specific, sourced and honest about uncertainty."
            description="Where resources use public prices, competitor features or commercial benchmarks, they distinguish evidence from examples and avoid universal claims. Studio-facing resources are built around real operational decisions rather than keyword volume."
          />
          <div className="mt-10 rounded-[32px] border border-mint/20 bg-mint/5 p-8 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Research standard</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ice">
                See how INKSIGHTS decides what counts as evidence.
              </h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                The methodology explains evidence labels, provenance, benchmark rules, confidence and case-study
                attribution.
              </p>
            </div>
            <a
              href="/research-methodology"
              className="mt-6 inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-mint hover:text-mint-soft md:mt-0"
            >
              Read the methodology
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CtaSection
        title="Start with the studio diagnosis."
        description="Run the free Studio Growth Check and use the result to decide whether a visibility fix, revenue audit, booking intervention or deeper intelligence work is justified."
      />
    </PublicShell>
  );
}
