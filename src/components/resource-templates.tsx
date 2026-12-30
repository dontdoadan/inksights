import type { ReactNode } from "react";
import { ArrowRight, Clock3, FlaskConical, ShieldCheck, Users } from "lucide-react";
import { PrimaryButton, SecondaryButton, SectionHeading } from "@/components/public-site";

/**
 * Shared Phase 4 templates for resource detail pages.
 * Presentation chrome only: tool calculations, inputs, lead capture,
 * consent and analytics live in the route files and are untouched here.
 */

export type RelatedResource = { href: string; label: string; description: string; kind?: string };

export function ResourceBreadcrumb({ kind, title }: { kind: "tool" | "guide"; title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-ink-deep">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-5 py-3 text-sm text-muted-foreground sm:px-6">
        <li>
          <a href="/resources" className="inline-flex min-h-11 items-center font-semibold transition hover:text-mint">
            Resources
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <a href="/resources#library" className="inline-flex min-h-11 items-center font-semibold transition hover:text-mint">
            {kind === "tool" ? "Tools" : "Guides"}
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="min-w-0 truncate font-semibold text-ice">
          {title}
        </li>
      </ol>
    </nav>
  );
}

export function ToolFactBar({
  does,
  who,
  time,
  evidence,
}: {
  does: string;
  who: string;
  time: string;
  evidence: string;
}) {
  const facts = [
    { icon: FlaskConical, label: "What it does", value: does },
    { icon: Users, label: "Who it is for", value: who },
    { icon: Clock3, label: "Time needed", value: time },
    { icon: ShieldCheck, label: "Evidence label", value: evidence },
  ] as const;
  return (
    <section aria-label="Tool summary" className="border-b border-border bg-ink">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="glow-card rounded-[24px] border border-border bg-ink-deep p-5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mint">
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ice">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ToolInterpretation({
  howToRead,
  assumptions,
}: {
  howToRead: string[];
  assumptions: string[];
}) {
  return (
    <section className="border-b border-border bg-ink-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-20">
        <SectionHeading
          eyebrow="Reading the result"
          title="How to read this — and what it cannot tell you."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="glow-card rounded-[32px] border border-mint/25 bg-ink p-7 md:p-8">
            <h3 className="font-display text-xl font-bold text-ice">How to read the result</h3>
            <ul className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-muted-foreground">
              {howToRead.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="glow-card rounded-[32px] border border-border bg-ink p-7 md:p-8">
            <h3 className="font-display text-xl font-bold text-ice">Assumptions and limitations</h3>
            <ul className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-muted-foreground">
              {assumptions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              How INKSIGHTS labels evidence is set out in the{" "}
              <a href="/research-methodology" className="font-bold text-mint hover:text-mint-soft">
                research methodology
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedResources({ items, title = "Keep following the constraint." }: { items: RelatedResource[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="border-b border-border bg-ink-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-20">
        <SectionHeading eyebrow="Related resources" title={title} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="glow-card group flex flex-col rounded-[32px] border border-border bg-ink p-6 transition hover:border-mint md:p-7"
            >
              {item.kind ? (
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">{item.kind}</p>
              ) : null}
              <h3 className="mt-2 font-display text-lg font-bold text-ice">{item.label}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-mint">
                Open resource
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Standard next-step routing shared by tool pages: free check first,
 *  £395 audit by enquiry (checkout stays closed until the chain is proven). */
export function ToolNextSteps({ children }: { children?: ReactNode }) {
  return (
    <section className="border-b border-border bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-20">
        <SectionHeading
          eyebrow="Your next step"
          title="One tool shows a signal. Diagnosis shows the constraint."
          description="Use the free Studio Growth Check to place this result alongside capacity, enquiries, cancellations and repeat clients — or request a founding Studio Intelligence Audit place by enquiry."
        />
        <div className="mt-9 flex flex-wrap gap-3">
          <PrimaryButton href="/studio-growth-check">Run the free Studio Growth Check</PrimaryButton>
          <SecondaryButton href="/offers/studio-intelligence-audit">Request a founding audit place</SecondaryButton>
        </div>
        {children}
      </div>
    </section>
  );
}

export function GuideContentsRail({
  items,
  updatedLabel,
}: {
  items: Array<{ id: string; title: string }>;
  updatedLabel?: string;
}) {
  return (
    <div className="glow-card rounded-[32px] border border-border bg-ink p-6 md:p-7 lg:sticky lg:top-24">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">On this page</p>
      <nav aria-label="On this page">
        <ul className="mt-3">
          {items.map((item, index) => (
            <li key={item.id} className={index > 0 ? "border-t border-border/60" : undefined}>
              <a
                href={`#${item.id}`}
                className="flex min-h-11 items-center gap-3 py-2 text-[15px] font-semibold leading-snug text-muted-foreground transition hover:text-mint"
              >
                <span aria-hidden="true" className="font-mono text-xs text-mint/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {updatedLabel ? (
        <p className="mt-5 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
          Last updated <span className="font-semibold text-ice">{updatedLabel}</span>. Reviewed under the{" "}
          <a href="/research-methodology" className="font-bold text-mint hover:text-mint-soft">
            INKSIGHTS evidence standard
          </a>
          .
        </p>
      ) : null}
    </div>
  );
}

export function GuideKeyTakeaways({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="glow-card rounded-[32px] border border-mint/25 bg-mint/5 p-7 md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Key takeaways</p>
      <ul className="mt-5 space-y-3.5 text-[17px] leading-[1.7] text-ice">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
