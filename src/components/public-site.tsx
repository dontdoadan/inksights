import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollProgress } from "@/components/interactive-home";

const primaryNav = [
  ["/solutions", "Diagnose"],
  ["/offers", "Services"],
  ["/resources", "Resources"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

// Secondary destinations shown only in the mobile menu and footer,
// grouped so the primary navigation stays to five items.
const secondaryGroups = [
  {
    title: "Services",
    links: [
      ["/offers/72-hour-visibility-fix", "72-Hour Visibility Fix"],
      ["/offers/studio-intelligence-audit", "£395 Studio Intelligence Audit"],
      ["/offers/primary-constraint-programme", "Primary Constraint Programme"],
      ["/offers/visibility-watch", "Visibility Watch"],
    ],
  },
  {
    title: "Studio tools",
    links: [
      ["/tattoo-studio-visibility-scorecard", "Visibility Scorecard"],
      ["/pricing-benchmark", "Pricing Benchmark"],
      ["/growth-model", "Revenue Growth Model"],
      ["/tattoo-studio-software", "Software comparison"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/case-studies", "Proof library"],
      ["/research-methodology", "Research methodology"],
      ["/press", "Press & research"],
      ["/industry", "Industry partners"],
      ["/support", "Customer support"],
      ["/auth", "Sign in"],
    ],
  },
] as const;

type LogoVariant = "primary-dark" | "primary-light" | "mono-white" | "icon";

const logoAssets: Record<LogoVariant, { src: string; width: number; height: number }> = {
  "primary-dark": { src: "/brand/logo-v3/primary-dark.svg", width: 210, height: 39 },
  "primary-light": { src: "/brand/logo-v3/primary-light.svg", width: 210, height: 39 },
  "mono-white": { src: "/brand/logo-v3/mono-white.svg", width: 210, height: 39 },
  icon: { src: "/brand/logo-v3/icon-flat.svg", width: 52, height: 52 },
};

export function Logo({
  variant = "primary-dark",
  className = "",
  decorative = false,
}: {
  variant?: LogoVariant;
  className?: string;
  decorative?: boolean;
}) {
  if (variant === "icon") {
    return (
      <svg
        viewBox="0 0 300 300"
        width="52"
        height="52"
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : "INKSIGHTS"}
        aria-hidden={decorative ? true : undefined}
        className={`brand-logo brand-logo-icon brand-logo-motion-mark ${className}`}
      >
        <rect className="brand-logo-bar brand-logo-bar-one" x="28" y="185" width="76" height="92" rx="38" fill="#FFFFFF" />
        <rect className="brand-logo-bar brand-logo-bar-two" x="112" y="141" width="76" height="136" rx="38" fill="#FFFFFF" />
        <rect className="brand-logo-bar brand-logo-bar-three" x="196" y="89" width="76" height="188" rx="38" fill="#FFFFFF" />
      </svg>
    );
  }

  const asset = logoAssets[variant];
  return (
    <img
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={decorative ? "" : "INKSIGHTS"}
      aria-hidden={decorative ? "true" : undefined}
      className={`brand-logo brand-logo-${variant} ${className}`}
      decoding="async"
    />
  );
}


/**
 * Number style A (approved 29 Dec 2026): Poppins Bold refined.
 * Wraps £/% symbols at 62% and decimal fractions at 78% via .num-sym/.num-frac,
 * preserving the exact text content of the supplied value.
 */
export function FormattedNumber({ value }: { value: string }) {
  const parts = value.split(/(£|%|\.\d+)/g).filter(Boolean);
  return (
    <span className="num-display">
      {parts.map((part, index) =>
        part === "£" || part === "%" ? (
          <span key={index} className="num-sym">{part}</span>
        ) : /^\.\d+$/.test(part) ? (
          <span key={index} className="num-frac">{part}</span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const isActive = (href: string) =>
    href === "/offers" ? pathname === "/offers" || pathname.startsWith("/offers/") : pathname === href;

  return (
    <>
      <a href="#main-content" className="sr-only z-[100] rounded-md bg-mint px-4 py-2 font-bold text-ink-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>

      <header className="site-header sticky top-0 z-50 border-b border-border/50 bg-ink-deep/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-6">
          <Link to="/" aria-label="INKSIGHTS home" className="mr-auto shrink-0">
            <Logo variant="primary-dark" />
          </Link>

          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-muted-foreground lg:flex" aria-label="Primary navigation">
            {primaryNav.map(([href, label]) => (
              <a
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`nav-link inline-flex min-h-11 items-center transition hover:text-ice ${isActive(href) ? "text-ice after:!right-0" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/studio-growth-check"
              className="shine-button hidden min-h-11 items-center whitespace-nowrap rounded-full bg-mint px-5 py-2.5 text-sm font-bold text-ink-deep transition hover:bg-mint-soft sm:inline-flex"
            >
              Free Growth Check
            </a>
            <button
              type="button"
              aria-label={open ? "Close site menu" : "Open site menu"}
              aria-expanded={open}
              aria-controls="mobile-site-menu"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-ice transition hover:border-mint lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              Menu
            </button>
          </div>
        </div>

        {open ? (
          <nav id="mobile-site-menu" aria-label="Mobile navigation" className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-border px-5 pb-6 pt-2 lg:hidden">
            <ul>
              {primaryNav.map(([href, label]) => (
                <li key={href} className="border-b border-border/60">
                  <a
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`flex min-h-11 items-center py-2 font-bold ${isActive(href) ? "text-mint" : "text-ice"}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="/studio-growth-check"
              className="shine-button mt-5 flex min-h-12 items-center justify-center rounded-full bg-mint px-5 py-3 font-bold text-ink-deep"
            >
              Run the free Growth Check
            </a>

            {secondaryGroups.map((group) => (
              <div key={group.title} className="mt-6">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{group.title}</h2>
                <ul className="mt-2">
                  {group.links.map(([href, label]) => (
                    <li key={href}>
                      <a href={href} className="flex min-h-11 items-center py-1.5 text-[15px] font-semibold text-muted-foreground transition hover:text-mint">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        ) : null}
      </header>
    </>
  );
}

export function SiteFooter() {
  const groups = [
    {
      title: "Services",
      links: [
        ["/studio-growth-check", "Free Studio Growth Check"],
        ["/offers/72-hour-visibility-fix", "72-Hour Visibility Fix"],
        ["/offers/studio-intelligence-audit", "Studio Intelligence Audit"],
        ["/offers", "All services"],
      ],
    },
    {
      title: "Resources",
      links: [
        ["/resources", "Tools and guides"],
        ["/solutions", "What we diagnose"],
        ["/case-studies", "Evidence standard"],
        ["/research-methodology", "Research methodology"],
      ],
    },
    {
      title: "Company",
      links: [
        ["/about", "About INKSIGHTS"],
        ["/industry", "Industry partners"],
        ["/contact", "Contact"],
        ["/support", "Customer support"],
        ["/press", "Press & research"],
        ["/auth", "Sign in"],
      ],
    },
  ] as const;

  const legalLinks = [
    ["/privacy", "Privacy"],
    ["/terms", "Terms"],
    ["/cookies", "Cookies"],
    ["/accessibility", "Accessibility"],
  ] as const;

  return (
    <footer className="border-t border-border bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="mono-white" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Growth intelligence, diagnostics and commercial systems designed specifically for UK tattoo studios.
            </p>
            <a href="mailto:contact@getinksights.co.uk" className="mt-4 inline-flex min-h-11 items-center break-all text-sm font-semibold text-mint hover:text-mint-soft">
              contact@getinksights.co.uk
            </a>
            <a
              href="mailto:contact@getinksights.co.uk?subject=Industry%20enquiry"
              className="flex min-h-11 items-center text-sm font-semibold text-mint hover:text-mint-soft"
            >
              Industry enquiries
            </a>
          </div>

          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ice">{group.title}</h2>
              <ul className="mt-3">
                {group.links.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="flex min-h-11 items-center py-1 text-sm text-muted-foreground transition hover:text-mint">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-5 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} INKSIGHTS. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5">
            {legalLinks.map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center transition hover:text-mint">
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("inksight:open-consent"))}
              className="inline-flex min-h-11 items-center text-left transition hover:text-mint"
            >
              Change cookie preferences
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function PublicShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen overflow-x-hidden bg-ink-deep text-foreground"><ScrollProgress /><SiteHeader /><main id="main-content" className="brand-dark brand-balanced">{children}</main><SiteFooter /></div>;
}

export function PageHero({ eyebrow, title, description, children, compact = false }: { eyebrow: string; title: ReactNode; description: ReactNode; children?: ReactNode; compact?: boolean }) {
  return <section className="brand-editorial-hero hero-ambient relative overflow-hidden border-b border-border"><div className="ambient-orb ambient-orb-one" aria-hidden="true" /><div className="ambient-orb ambient-orb-two" aria-hidden="true" /><Logo variant="icon" decorative className="page-hero-logo-mark" /><div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink-deep/55 to-ink-deep" /><div className={`relative mx-auto max-w-7xl px-6 ${compact ? "py-16 md:py-20" : "py-20 md:py-28"}`}><p className="text-xs font-bold uppercase tracking-[0.2em] text-mint">{eyebrow}</p><h1 className="mt-5 max-w-5xl text-balance font-display text-4xl font-black leading-[1.02] tracking-tight text-ice sm:text-5xl md:text-7xl">{title}</h1><div className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</div>{children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}</div></section>;
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) { return <a href={href} className="shine-button group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-mint px-8 py-4 font-bold text-ink-deep transition hover:bg-mint-soft">{children}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></a>; }
export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) { return <a href={href} className="outline-button inline-flex min-h-14 items-center justify-center rounded-full border border-border px-8 py-4 font-bold text-ice transition hover:border-mint hover:text-mint">{children}</a>; }
export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: ReactNode; description?: ReactNode }) { return <div className="max-w-3xl">{eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">{eyebrow}</p> : null}<h2 className="mt-3 text-balance font-display text-3xl font-black tracking-tight text-ice md:text-5xl">{title}</h2>{description ? <div className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{description}</div> : null}</div>; }
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) { return <div className={`interactive-card rounded-[32px] border border-border bg-ink p-6 ${className}`}>{children}</div>; }
export function CtaSection({ eyebrow = "Start with the diagnosis", title = "Find your studio’s next useful step.", description = "Use your studio figures to explore where there may be room to improve. Your free result is an estimate; it helps decide what to investigate next." }: { eyebrow?: string; title?: string; description?: string }) { return <section className="brand-dark relative overflow-hidden border-y border-border bg-ink"><div className="ambient-orb ambient-orb-one" aria-hidden="true" /><Logo variant="icon" decorative className="cta-logo-mark" /><div className="relative mx-auto max-w-5xl px-6 py-16 text-center md:py-24"><p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">{eyebrow}</p><h2 className="mt-4 text-balance font-display text-4xl font-black text-ice md:text-6xl">{title}</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p><div className="mt-8 flex justify-center"><PrimaryButton href="/studio-growth-check">Run the free Studio Growth Check</PrimaryButton></div></div></section>; }
export function RevenueLeakageMap() {
  const steps = [
    ["01", "Search", "Can the right clients find you?"],
    ["02", "Enquiry", "Do they submit a useful request?"],
    ["03", "Booking", "Does demand become protected time?"],
    ["04", "Session", "Does capacity become revenue?"],
    ["05", "Return", "Does one client become repeat value?"],
  ] as const;
  const mapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = mapRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.28 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [paused, visible, steps.length]);

  return (
    <div
      ref={mapRef}
      className={`revenue-leakage-map brand-dark rounded-3xl border border-mint/25 bg-ink-deep p-5 shadow-2xl shadow-black/20 md:p-7 ${visible ? "is-visible" : ""}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-mint">Revenue leakage map</p>
          <h3 className="mt-2 font-display text-2xl font-black text-ice">Where does momentum disappear?</h3>
        </div>
        <div className="hidden h-10 w-10 items-center justify-center rounded-xl border border-mint/30 bg-mint/10 font-mono text-xs text-mint sm:flex">MODEL</div>
      </div>
      <div className="mt-7 grid gap-3 md:grid-cols-5">
        {steps.map(([number, label, text], index) => {
          const active = index === activeStep;
          const complete = index < activeStep;
          return (
            <button
              key={number}
              type="button"
              onClick={() => setActiveStep(index)}
              onFocus={() => setActiveStep(index)}
              onPointerEnter={() => setActiveStep(index)}
              className={`revenue-leakage-step relative rounded-2xl border border-border bg-ink p-5 text-left ${active ? "is-active" : ""} ${complete ? "is-complete" : ""}`}
              aria-pressed={active}
            >
              <div className="font-mono text-xs text-mint">{number}</div>
              <h4 className="mt-3 font-display text-xl font-black text-ice">{label}</h4>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{text}</p>
              {index < steps.length - 1 ? <span className="revenue-leakage-connector pointer-events-none absolute -right-2.5 top-1/2 hidden h-px w-5 bg-mint/50 md:block" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>
      <div className="mt-5 rounded-2xl border border-amber-300/25 bg-amber-300/5 p-4 text-sm leading-relaxed text-muted-foreground">
        <strong className="text-ice">INKSIGHTS principle:</strong> more traffic is not automatically the answer. Find the first material point where demand, time or value is being lost.
      </div>
    </div>
  );
}
export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) { return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />; }
export function ArticleLayout({ children, aside }: { children: ReactNode; aside?: ReactNode }) { return <section className="bg-ink-deep"><div className={`mx-auto grid max-w-7xl gap-10 px-6 py-14 md:py-20 ${aside ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "max-w-4xl"}`}><article className="article-prose min-w-0">{children}</article>{aside ? <aside className="lg:sticky lg:top-24 lg:self-start">{aside}</aside> : null}</div></section>; }
export function SourceList({ sources }: { sources: Array<{ label: string; href: string; note?: string }> }) { return <section aria-labelledby="sources-heading" className="mt-12 border-t border-border pt-8"><h2 id="sources-heading" className="font-display text-2xl font-black text-ice">Sources and verification</h2><ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">{sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer" className="font-semibold text-mint hover:text-mint-soft">{source.label}</a>{source.note ? ` — ${source.note}` : ""}</li>)}</ul></section>; }
export function Disclaimer({ children }: { children: ReactNode }) { return <div className="rounded-2xl border border-amber-300/35 bg-amber-300/10 p-5 text-sm leading-relaxed text-amber-100"><strong className="text-amber-200">Important:</strong> {children}</div>; }
