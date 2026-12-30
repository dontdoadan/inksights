import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Database, GitPullRequest, ShieldCheck, Workflow } from "lucide-react";
import { CtaSection, JsonLd, PageHero, PrimaryButton, PublicShell, SectionHeading } from "@/components/public-site";
import { Reveal } from "@/components/interactive-home";

const CANONICAL_URL = "https://getinksights.co.uk/case-studies";

export const Route = createFileRoute("/case-studies")({
  component: ProofPage,
  head: () => ({
    meta: [
      { title: "INKSIGHTS Proof Library | Systems and Demonstrations" },
      { name: "description", content: "Review clearly labelled INKSIGHTS demonstrations, working systems, validation standards and future client case-study criteria." },
      { property: "og:title", content: "INKSIGHTS Proof Library" },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

function ProofPage() {
  return (
    <PublicShell>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "INKSIGHTS proof library",
        url: CANONICAL_URL,
        description: "Transparent demonstrations and system validation for INKSIGHTS.",
      }} />
      <PageHero
        eyebrow="Proof without fabrication"
        title={<>Demonstrations are labelled. Unknowns stay unknown.</>}
        description={<>INKSIGHTS is early-stage. This library shows working infrastructure, transparent methodology and simulated examples until genuine studio outcomes can be published with permission.</>}
      >
        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton href="/studio-growth-check">Run the free Growth Check</PrimaryButton>
          <a href="/offers/studio-intelligence-audit" className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint">Request a founding audit place</a>
        </div>
      </PageHero>

      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-10">
          <div className="flex items-start gap-3 rounded-[32px] border border-amber-300/35 bg-amber-300/10 p-5 text-sm leading-relaxed text-amber-100">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
            <p><strong className="text-amber-200">Current proof status:</strong> no performance result on this page is presented as a completed paying-client case study. Demonstration numbers illustrate how the reporting system works. <a href="/research-methodology" className="font-bold underline underline-offset-2">Read the evidence and case-study standard.</a></p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Proof architecture"
            title="Three proof classes. One evidence standard."
            description="INKSIGHTS separates working infrastructure, labelled demonstrations and verified client outcomes so capability can be shown without confusing simulation with evidence."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              [Database, "System proof", "Show what is already built and working.", "Diagnostics, scoring, evidence handling, studio records, lead qualification and controlled routing can be demonstrated without presenting them as client outcomes."],
              [Workflow, "Demonstration proof", "Show the method with labelled sample data.", "Simulated examples can demonstrate how INKSIGHTS interprets signals, identifies a constraint and turns that diagnosis into a recommendation."],
              [ShieldCheck, "Client proof", "Publish outcomes only when they are verifiable.", "Real case studies should include baseline, intervention, measurement window, external factors, result and limitations."],
            ].map(([Icon, eyebrow, title, description]) => {
              const ProofIcon = Icon as typeof Database;
              return (
                <div key={String(eyebrow)} className="rounded-[32px] border border-border bg-ink p-8">
                  <ProofIcon className="h-7 w-7 text-mint" />
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-mint">{String(eyebrow)}</p>
                  <h2 className="mt-3 font-display text-2xl font-black text-ice">{String(title)}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{String(description)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Demonstration proof"
            title="Visibility exists, but the booking path is unclear."
            description="A simulated studio profile is used to show the diagnostic output and proposed 72-hour correction without exposing or misrepresenting a real business."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
            <div className="rounded-[32px] border border-border bg-ink p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Simulated input</p>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li>• Multi-artist UK studio</li>
                <li>• Strong recent portfolio</li>
                <li>• Instagram profile receives traffic</li>
                <li>• Website and enquiry link both available</li>
                <li>• No clear response-time promise</li>
                <li>• Booking instructions split across several highlights</li>
              </ul>
            </div>
            <div className="rounded-[32px] border border-mint/35 bg-gradient-to-br from-ink-elev to-ink p-8">
              <p className="mb-4 inline-flex rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-200">Illustrative — fictional studio, simulated scores</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[["Visibility", "64"], ["Trust", "78"], ["Conversion", "36"], ["Readiness", "85"]].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-border bg-ink-deep p-4">
                    <div className="font-display text-3xl font-black text-mint">{value}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-border bg-ink-deep p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Primary diagnosis</p>
                <h2 className="mt-2 font-display text-2xl font-black text-ice">The studio is visible enough to lose enquiries.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Visitors can see credible work but must decide between several unclear routes. The first intervention is conversion clarity, not more content volume.</p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ["Day 1", "Replace vague profile headline and separate client-facing booking action."],
                  ["Day 2", "Create one pinned booking explainer and reduce competing profile links."],
                  ["Day 3", "Verify mobile journey, enquiry fields and response expectation."],
                ].map(([day, action]) => (
                  <div key={day} className="rounded-2xl border border-border bg-ink p-4">
                    <div className="font-bold text-mint">{day}</div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-20 md:py-28">
          <SectionHeading eyebrow="System proof" title="What you can ask us to explain." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              [Database, "How your check is calculated", "Review how your submitted figures feed an estimate, which assumptions it uses and where better evidence is needed."],
              [Workflow, "Why a next step is recommended", "Ask why a visibility fix, a structured audit or more measurement would be useful for your studio."],
              [GitPullRequest, "What changed", "A useful intervention records the starting point, the agreed changes and the checks used to verify them."],
              [ShieldCheck, "What remains uncertain", "Ask which information is missing and what can be measured before a result is claimed."],
            ].map(([Icon, title, description]) => {
              const ProofIcon = Icon as typeof Database;
              return (
                <div key={String(title)} className="rounded-[32px] border border-border bg-ink-deep p-8">
                  <ProofIcon className="h-7 w-7 text-mint" />
                  <h2 className="mt-5 font-display text-xl font-black text-ice">{String(title)}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{String(description)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Client proof standard"
            title="What a real client result must include."
            description="A future case study will not be published from one good week or an unattributed screenshot."
          />
          <Reveal><ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {[["1 · Baseline", "Measure the starting point first — including what cannot yet be measured."], ["2 · Intervention", "One agreed change, recorded with its start date and owner."], ["3 · Measured period", "Compare over a stated window, with permission, before anything is claimed."]].map(([title, text]) => (
              <li key={title} className="glow-card rounded-[32px] border border-mint/30 bg-ink p-8"><p className="font-display text-xl font-black text-mint">{title}</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></li>
            ))}
          </ol></Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[
              "Client permission and a clear description of the studio context",
              "The starting baseline, including what could not be measured",
              "Exact intervention and implementation period",
              "Relevant external factors such as seasonality, ad spend or staffing changes",
              "Outcome window long enough to avoid claiming short-term noise as a result",
              "Commercial metrics alongside limitations and unsuccessful elements",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-border bg-ink p-5 text-sm leading-relaxed text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />{item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaSection title="Start with your studio. Build evidence from what happens next." />
    </PublicShell>
  );
}
