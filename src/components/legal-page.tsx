import type { ReactNode } from "react";
import { PageHero, PublicShell } from "@/components/public-site";

const legalLinks = [
  ["/privacy", "Privacy Notice"],
  ["/terms", "Website and Service Terms"],
  ["/cookies", "Cookie and Tracking Notice"],
  ["/accessibility", "Accessibility Statement"],
] as const;

export function LegalPage({
  eyebrow,
  title,
  description,
  updated = "26 July 2026",
  sections = [],
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated?: string;
  sections?: ReadonlyArray<readonly [string, string]>;
  children: ReactNode;
}) {
  return (
    <PublicShell>
      <PageHero eyebrow={eyebrow} title={title} description={description} compact />
      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glow-card rounded-[32px] border border-border bg-ink p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Last updated</p>
              <p className="mt-2 font-display text-xl font-black text-ice">{updated}</p>
              {sections.length > 0 ? (
                <nav aria-label="Contents" className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Contents</p>
                  <ol className="mt-3 space-y-1">
                    {sections.map(([id, label]) => (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          className="flex min-h-11 items-center rounded-2xl px-3 text-sm font-semibold text-muted-foreground transition hover:bg-ink-deep hover:text-mint"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <nav aria-label="Legal pages" className="mt-6 border-t border-border pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Legal pages</p>
                <ul className="mt-3 space-y-1">
                  {legalLinks.map(([href, label]) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="flex min-h-11 items-center rounded-2xl px-3 text-sm font-semibold text-muted-foreground transition hover:bg-ink-deep hover:text-mint"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("inksight:open-consent"))}
                  className="mt-2 flex min-h-11 w-full items-center rounded-2xl px-3 text-left text-sm font-semibold text-muted-foreground transition hover:bg-ink-deep hover:text-mint"
                >
                  Change cookie preferences
                </button>
              </nav>
            </div>
          </aside>
          <article className="article-prose min-w-0 max-w-3xl text-[1.0625rem] leading-[1.85]">{children}</article>
        </div>
      </section>
    </PublicShell>
  );
}
