import { createFileRoute, notFound, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle, CheckCircle2, Clock3, Loader2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { FoundingStudioCompletionExperience, FoundingStudioInviteExperience } from "@/components/founding-studio-experience";
import { Reveal } from "@/components/interactive-home";
import {
  FormattedNumber,
  JsonLd,
  PageHero,
  PrimaryButton,
  PublicShell,
  SectionHeading,
} from "@/components/public-site";
import { createCheckoutSession, verifyCheckoutSession } from "@/lib/payments.functions";
import { trackWebsiteEvent } from "@/lib/website-events";
import { getPublicOffer, growthLeverLabels } from "@/lib/offer-data";

const OFFER_SEO: Record<string, { title: string; description: string }> = {
  "primary-constraint-programme": { title: "Tattoo Studio Improvement Programme | INKSIGHTS", description: "Implement one evidenced studio priority with an INKSIGHTS Primary Constraint Programme. Scope, price, responsibilities and outcome review agreed in writing." },
  "founding-studio-pilot": { title: "Founding Studio Pilot: Scope & Cost | INKSIGHTS", description: "Application-only implementation for one UK tattoo studio: £1,500 setup plus £750/month for three months. Review scope, requirements and minimum commitment." },
  "studio-intelligence-audit": {
    title: "Tattoo Studio Business Audit UK | INKSIGHTS",
    description:
      "A £395 one-off audit for UK tattoo studios: visibility, competitors, booking journey, prioritised recommendations, a 90-day plan and findings session.",
  },
  "72-hour-visibility-fix": {
    title: "Tattoo Studio SEO & Google Visibility Fix | INKSIGHTS",
    description:
      "£249 one-off visibility fix for UK tattoo studios. Profile, local-search and booking-route corrections over three working days once intake and access are complete.",
  },
  "visibility-watch": {
    title: "Tattoo Studio Google Visibility Monitoring | INKSIGHTS",
    description:
      "£99/month Visibility Watch for UK tattoo studios. Monitor agreed search, public-profile and reputation changes, with prioritised actions when needed.",
  },
  "revenue-audit": {
    title: "Tattoo Studio Revenue Audit UK | INKSIGHTS",
    description:
      "Diagnose tattoo studio revenue leakage across enquiries, bookings, capacity, cancellations, transaction value, repeat work and measurement.",
  },
  "booking-retention-engine": {
    title: "Tattoo Studio Booking & Retention System | INKSIGHTS",
    description:
      "Build a controlled tattoo studio enquiry, booking, reminder, cancellation, follow-up and client-retention system around the studio's real workflow.",
  },
};

export const Route = createFileRoute("/offers/$slug")({
  beforeLoad: ({ params }) => { if (!getPublicOffer(params.slug)) throw notFound(); },
  component: OfferPage,
  validateSearch: (search: Record<string, unknown>) => ({
    checkout: typeof search.checkout === "string" ? search.checkout : undefined,
    session_id: typeof search.session_id === "string" ? search.session_id : undefined,
    lead_id: typeof search.lead_id === "string" ? search.lead_id : undefined,
    audit_id: typeof search.audit_id === "string" ? search.audit_id : undefined,
    invite: typeof search.invite === "string" ? search.invite : undefined,
  }),
  head: ({ params, match }) => {
    const offer = getPublicOffer(params.slug);
    const canonical = `https://getinksights.co.uk/offers/${params.slug}`;
    const routeSearch = (match.search || {}) as Record<string, unknown>;
    const privateFoundingState = typeof routeSearch.invite === "string" || routeSearch.checkout === "founding-success";
    const seo = offer ? OFFER_SEO[offer.slug] : undefined;
    return {
      meta: [
        { title: seo?.title ?? (offer ? `${offer.name} | INKSIGHTS` : "INKSIGHTS Offer") },
        ...(privateFoundingState || !offer ? [{ name: "robots", content: "noindex,nofollow,noarchive" }] : []),
        { name: "description", content: seo?.description ?? offer?.summary ?? "INKSIGHTS tattoo studio growth solution." },
        { property: "og:title", content: seo?.title ?? offer?.name ?? "INKSIGHTS Offer" },
        { property: "og:description", content: seo?.description ?? offer?.summary ?? "INKSIGHTS tattoo studio growth solution." },
        { property: "og:url", content: canonical },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: canonical }],
    };
  },
  headers: ({ match }) => {
    const routeSearch = (match.search || {}) as Record<string, unknown>;
    const privateFoundingState = typeof routeSearch.invite === "string" || routeSearch.checkout === "founding-success";
    return privateFoundingState ? { "X-Robots-Tag": "noindex, nofollow, noarchive" } : undefined;
  },
});

function OfferPage() {
  const { slug } = Route.useParams();
  const search = useSearch({ from: "/offers/$slug" });
  const offer = getPublicOffer(slug);
  const verifyCheckout = useServerFn(verifyCheckoutSession);
  const [checkoutVerification, setCheckoutVerification] = useState<"idle" | "checking" | "paid" | "failed">("idle");

  useEffect(() => {
    if (!offer || search.checkout !== "success") return;
    if (!search.session_id) { setCheckoutVerification("failed"); return; }
    setCheckoutVerification("checking");
    void verifyCheckout({ data: { sessionId: search.session_id } })
      .then((verified) => {
        if (!verified.paid || verified.offerSlug !== offer.slug) {
          setCheckoutVerification("failed");
          trackWebsiteEvent("checkout_error", { offer: offer.slug, reason: "payment_not_verified" });
          return;
        }
        setCheckoutVerification("paid");
        trackWebsiteEvent("payment_completed", {
          offer: offer.slug,
          amount_minor: verified.amountTotal || 0,
          currency: verified.currency || "gbp",
        });
      })
      .catch(() => {
        setCheckoutVerification("failed");
        trackWebsiteEvent("checkout_error", { offer: offer.slug, reason: "verification_failed" });
      });
  }, [offer, search.checkout, search.session_id, verifyCheckout]);

  if (!offer) {
    return (
      <PublicShell>
        <PageHero eyebrow="Offer not found" title="This solution is not currently published." description="Return to the complete INKSIGHTS offer catalogue." compact>
          <PrimaryButton href="/offers">View all solutions</PrimaryButton>
        </PageHero>
      </PublicShell>
    );
  }

  if (offer.slug === "studio-intelligence-audit" && search.invite) {
    return <FoundingStudioInviteExperience token={search.invite} />;
  }

  if (offer.slug === "studio-intelligence-audit" && search.checkout === "founding-success" && search.session_id) {
    return <FoundingStudioCompletionExperience sessionId={search.session_id} />;
  }

  const canonical = `https://getinksights.co.uk/offers/${offer.slug}`;
  return (
    <PublicShell>
      <JsonLd data={[{
        "@context": "https://schema.org",
        "@type": "Service",
        name: offer.name,
        description: offer.summary,
        url: canonical,
        provider: { "@type": "Organization", name: "INKSIGHTS", url: "https://getinksights.co.uk" },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        offers: offer.structuredPrice
          ? {
              "@type": "Offer",
              priceCurrency: "GBP",
              price: offer.structuredPrice,
              availability: offer.checkoutEnabled === false ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
              url: canonical,
            }
          : undefined,
      }, {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Services", item: "https://getinksights.co.uk/offers" },
          { "@type": "ListItem", position: 2, name: offer.name, item: canonical },
        ],
      }]} />
      <nav aria-label="Breadcrumb" className="border-b border-border bg-ink-deep">
        <ol className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 text-sm text-muted-foreground">
          <li><a href="/offers" className="inline-flex min-h-11 items-center font-semibold transition hover:text-mint">Services</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="truncate text-ice">{offer.name}</li>
        </ol>
      </nav>

      <PageHero eyebrow={offer.eyebrow} title={offer.name} description={offer.summary}>
        <OfferCta offer={offer} leadId={search.lead_id} auditId={search.audit_id} />
        <a href="/studio-growth-check" className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint">Run the free Growth Check</a>
        {offer.slug === "studio-intelligence-audit" ? (
          <p className="w-full text-sm font-semibold text-mint-soft">£395 founding place — five places, no VAT added, then £595. Founding places are confirmed by enquiry first — no payment is taken on this page.</p>
        ) : null}
      </PageHero>

      {search.checkout === "success" && checkoutVerification === "checking" && (
        <div role="status" className="border-b border-border bg-ink px-6 py-4 text-center text-sm font-medium text-ice">
          Verifying payment with Stripe…
        </div>
      )}
      {search.checkout === "success" && checkoutVerification === "paid" && (
        <div role="status" className="border-b border-mint/30 bg-mint/10 px-6 py-4 text-center text-sm font-medium text-mint">
          Payment verified. INKSIGHTS will contact you within one working day to begin intake.
        </div>
      )}
      {search.checkout === "success" && checkoutVerification === "failed" && (
        <div role="alert" className="border-b border-amber-300/30 bg-ink px-6 py-4 text-center text-sm font-medium text-amber-200">
          Payment could not be verified here. Check your Stripe receipt or contact INKSIGHTS before paying again.
        </div>
      )}
      {search.checkout === "cancelled" && (
        <div className="border-b border-amber-300/30 bg-amber-300/10 px-6 py-4 text-center text-sm font-medium text-amber-200">
          Checkout was cancelled. No payment was taken. Founding places are confirmed by enquiry first — request a place and we will confirm the next step.
        </div>
      )}

      <section aria-label="Offer facts" className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="glow-card grid gap-6 rounded-3xl border border-border bg-ink-deep p-6 md:grid-cols-3 md:p-8">
            <Info label="Price" value={<FormattedNumber value={offer.slug === "studio-intelligence-audit" ? "£395 founding place — five places, no VAT added, then £595" : offer.price} />} />
            <Info label="Delivery" value={offer.timeframe} icon={<Clock3 className="h-5 w-5" aria-hidden="true" />} />
            <Info label="Fit" value={offer.idealFor[0]} />
          </div>
          <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div><dt className="font-bold text-ice">Billing</dt><dd className="mt-1 leading-relaxed text-muted-foreground">{offer.billing}</dd></div>
            <div><dt className="font-bold text-ice">Availability</dt><dd className="mt-1 leading-relaxed text-muted-foreground">{offer.commercialStatus}</dd></div>
            <div><dt className="font-bold text-ice">Growth levers</dt><dd className="mt-1 leading-relaxed text-muted-foreground">{offer.growthLevers.map((lever) => growthLeverLabels[lever]).join(" · ")}</dd></div>
            <div><dt className="font-bold text-ice">Performance pricing</dt><dd className="mt-1 leading-relaxed text-muted-foreground">{offer.performancePricing}</dd></div>
          </dl>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="What you receive" title="A defined output, not an open-ended promise." description={offer.problem} />
              <ul className="mt-8 space-y-4">
                {offer.deliverables.map((item) => (
                  <li key={item} className="glow-card flex gap-3 rounded-xl border border-border bg-ink p-4 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {offer.slug === "studio-intelligence-audit" ? (
                <p className="mt-5 rounded-2xl border border-mint/25 bg-mint/5 p-5 text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-ice">Delivery commitment:</strong> once your founding place is confirmed, we email the intake request. Written findings follow within five business days of complete data, then a 60-minute findings session. Implementation and monitoring are separate purchases.
                </p>
              ) : null}
            </div>
            <div>
              <SectionHeading eyebrow="Best fit" title="Who this route is designed for." />
              <ul className="mt-8 space-y-4">
                {offer.idealFor.map((item) => (
                  <li key={item} className="glow-card flex gap-3 rounded-xl border border-border bg-ink p-4 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading eyebrow="Delivery sequence" title="How the work moves from diagnosis to verification." />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {offer.process.map((step, index) => (
              <div key={step.title} className="glow-card rounded-2xl border border-border bg-ink-deep p-6">
                <div className="font-display text-4xl font-black text-mint/35">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-5 font-display text-xl font-black text-ice">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-2 md:py-28">
          <div className="glow-card rounded-2xl border border-mint/35 bg-mint/5 p-7">
            <h2 className="flex items-center gap-3 font-display text-2xl font-black text-ice"><CheckCircle2 className="h-6 w-6 text-mint" />What we need from you</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {offer.requirements.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </div>
          <div className="glow-card rounded-2xl border border-amber-300/35 bg-amber-300/5 p-7">
            <h2 className="flex items-center gap-3 font-display text-2xl font-black text-ice"><AlertTriangle className="h-6 w-6 text-amber-200" />Not included or promised</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {offer.exclusions.map((item) => <li key={item} className="flex gap-2"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-ink">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <SectionHeading eyebrow="Questions before commitment" title="Scope, billing and limitations." />
          <div className="mt-8 space-y-3">
            {offer.faqs.map(([question, answer]) => (
              <details key={question} className="glow-card rounded-2xl border border-border bg-ink-deep p-5 open:border-mint/50">
                <summary className="flex min-h-11 cursor-pointer list-none items-center font-display text-lg font-bold text-ice [&::-webkit-details-marker]:hidden">{question}</summary>
                <p className="mt-4 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-ink-deep">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-6 py-16 md:py-20">
          <Reveal>
            <h2 className="text-balance font-display text-3xl font-black text-ice md:text-4xl">
              {offer.slug === "studio-intelligence-audit" ? "One studio. One clear diagnosis. £395." : `Check whether ${offer.name} is the correct next step.`}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              {offer.slug === "studio-intelligence-audit"
                ? "£395 founding place — five places, no VAT added, then £595. Founding places are confirmed by enquiry first — no payment is taken on this page, and there is no subscription or mandatory sales call."
                : offer.summary}
            </p>
          </Reveal>
          <div className="flex flex-wrap items-center gap-4">
            <OfferCta offer={offer} leadId={search.lead_id} auditId={search.audit_id} />
            <a href="/studio-growth-check" className="inline-flex min-h-12 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 transition hover:decoration-mint">Run the free Growth Check</a>
          </div>
          {offer.slug === "studio-intelligence-audit" ? (
            <p className="text-xs text-muted-foreground">Please review the <a href="/terms" className="font-bold text-mint">terms</a> and <a href="/privacy" className="font-bold text-mint">privacy notice</a> before confirming a founding place.</p>
          ) : null}
        </div>
      </section>

      <div aria-hidden="true" className="h-24 md:h-20" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-ink-deep/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-black text-ice sm:text-base">{offer.name}</p>
            <p className="truncate text-xs font-semibold text-mint-soft sm:text-sm"><FormattedNumber value={offer.slug === "studio-intelligence-audit" ? "£395 founding place — five places, no VAT added, then £595" : offer.price} /></p>
          </div>
          <a href="/studio-growth-check" className="hidden min-h-11 items-center font-bold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint md:inline-flex">Run the free Growth Check</a>
          <OfferCta offer={offer} leadId={search.lead_id} auditId={search.audit_id} />
        </div>
      </div>
    </PublicShell>
  );
}

function OfferCta({
  offer,
  leadId,
  auditId,
}: {
  offer: { slug: string; name: string; checkoutUrl?: string; stripePriceId?: string; checkoutEnabled?: boolean };
  leadId?: string;
  auditId?: string;
}) {
  if (offer.stripePriceId && offer.checkoutEnabled !== false) {
    return <CheckoutButton offer={offer} leadId={leadId} auditId={auditId} />;
  }
  if (offer.slug === "studio-intelligence-audit") {
    return <PrimaryButton href="/contact?topic=studio-intelligence-audit">Request a founding place</PrimaryButton>;
  }
  return (
    <PrimaryButton href={`/contact?topic=${offer.slug === "founding-studio-pilot" || offer.slug === "booking-retention-engine" || offer.slug === "revenue-audit" ? "other" : offer.slug}`}>
      Discuss this service
    </PrimaryButton>
  );
}

function CheckoutButton({
  offer,
  leadId,
  auditId,
}: {
  offer: { slug: string; name: string; checkoutUrl?: string };
  leadId?: string;
  auditId?: string;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const startCheckout = useServerFn(createCheckoutSession);

  return (
    <button
      type="button"
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);
        trackWebsiteEvent("checkout_started", { offer: offer.slug });

        if (offer.checkoutUrl) {
          window.location.href = offer.checkoutUrl;
          return;
        }

        try {
          const { url } = await startCheckout({ data: { slug: offer.slug, leadId, auditId } });
          if (url) {
            window.location.href = url;
            return;
          }
          throw new Error("Checkout session did not return a URL.");
        } catch {
          trackWebsiteEvent("checkout_error", { offer: offer.slug, reason: "checkout_initialization_failed" });
          toast.error("Secure checkout is temporarily unavailable. Please ask a scope question and we will help you complete the purchase.");
          setIsLoading(false);
        }
      }}
      className="shine-button inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-bold text-ink-deep transition hover:bg-mint-soft disabled:opacity-60 sm:px-6"
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {offer.slug === "studio-intelligence-audit" ? "Buy the audit — £395 one-off" : "Continue to secure checkout"}
    </button>
  );
}

function Info({ label, value, icon }: { label: string; value: ReactNode; icon?: ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-mint">{icon}{label}</div>
      <p className="mt-2 leading-relaxed text-ice">{value}</p>
    </div>
  );
}
