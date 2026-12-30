import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { FormEvent, useRef, useState, type CSSProperties } from "react";

import { FormattedNumber, PublicShell } from "@/components/public-site";
import { ResourceBreadcrumb } from "@/components/resource-templates";
import { trackWebsiteEvent } from "@/lib/website-events";

const AUDIT_URL = "https://ukaxsqwnkoqbbsufpzga.supabase.co/functions/v1/revenue-audit-v1";

export const Route = createFileRoute("/studio-growth-check")({
  validateSearch: (search: Record<string, unknown>) => ({
    source: typeof search.source === "string" ? search.source : undefined,
    score: typeof search.score === "string" ? search.score : undefined,
    weakest: typeof search.weakest === "string" ? search.weakest : undefined,
    gaps: typeof search.gaps === "string" ? search.gaps : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Free Studio Growth Check — INKSIGHTS" },
      {
        name: "description",
        content:
          "Free Growth Check for UK tattoo studios with 3+ artists. Use your figures to estimate opportunities in bookings, capacity and repeat work. No payment required.",
      },
    ],
    links: [{ rel: "canonical", href: "https://getinksights.co.uk/studio-growth-check" }],
  }),
  component: RevenueAuditPage,
});

type Result = {
  lead_id?: string;
  audit_id?: string;
  estimate: { annual_low: number; annual_high: number; primary_opportunity: string; score: number };
  findings: Array<{ label: string; annual_low: number; annual_high: number }>;
  recommendations: string[];
  disclaimer: string;
};

const currency = (value: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);

const STEPS = [
  { number: "01", title: "Studio basics", short: "Studio" },
  { number: "02", title: "Your numbers", short: "Numbers" },
  { number: "03", title: "Email and consent", short: "Result" },
] as const;

// Which step each field lives on, so validation can take the user
// straight to the step that needs attention.
const FIELD_STEP: Record<string, number> = {
  studio_name: 0,
  name: 0,
  website: 0,
  area: 0,
  team_size: 0,
  monthly_revenue: 1,
  monthly_enquiries: 1,
  monthly_bookings: 1,
  average_booking_value: 1,
  monthly_available_hours: 1,
  monthly_booked_hours: 1,
  repeat_client_rate: 1,
  cancellation_rate: 1,
  no_show_rate: 1,
  primary_problem: 1,
  email: 2,
  consent: 2,
};

function fieldError(input: HTMLInputElement | HTMLSelectElement): string {
  const value = input.value.trim();
  if (input.name === "consent" && input instanceof HTMLInputElement && !input.checked) {
    return "Please tick this box so we can generate and follow up your check.";
  }
  if (input.required && !value) {
    return input.type === "email"
      ? "Enter your email address so we can send and follow up your result."
      : "This field is needed for the estimate. Use your best average-month figure rather than zero.";
  }
  if (input.type === "email" && value && !/^\S+@\S+\.\S+$/.test(value)) {
    return "That email address does not look complete. Check it and try again.";
  }
  if (input.type === "number" && value) {
    const number = Number(value);
    const min = input.min ? Number(input.min) : undefined;
    const max = input.max ? Number(input.max) : undefined;
    if (Number.isNaN(number)) return "Enter a number, for example 5 or 30000.";
    if (input.name === "team_size" && number < 3) {
      return "This check is designed for studios with 3 or more artists.";
    }
    if (min !== undefined && number < min) return `Enter ${min} or more.`;
    if (max !== undefined && number > max) return `Enter ${max} or less.`;
  }
  return "";
}

function RevenueAuditPage() {
  const search = Route.useSearch();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRefs = useRef<Array<HTMLHeadingElement | null>>([]);

  function validateStep(stepIndex: number): boolean {
    const form = formRef.current;
    if (!form) return true;
    const errors: Record<string, string> = {};
    let firstInvalid: HTMLElement | null = null;

    form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((input) => {
      if (FIELD_STEP[input.name] !== stepIndex) return;
      const message = fieldError(input);
      if (message) {
        errors[input.name] = message;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    // Cross-field check the calculation depends on: booked hours cannot
    // exceed available hours in the same average month.
    if (stepIndex === 1) {
      const available = Number((form.elements.namedItem("monthly_available_hours") as HTMLInputElement)?.value || 0);
      const bookedInput = form.elements.namedItem("monthly_booked_hours") as HTMLInputElement | null;
      const booked = Number(bookedInput?.value || 0);
      if (available > 0 && booked > available && bookedInput) {
        errors.monthly_booked_hours =
          "Booked hours cannot be more than available hours in the same month. Check both figures.";
        if (!firstInvalid) firstInvalid = bookedInput;
      }
    }

    setFieldErrors((current) => {
      const next = { ...current };
      Object.keys(FIELD_STEP).forEach((name) => {
        if (FIELD_STEP[name] === stepIndex) delete next[name];
      });
      return { ...next, ...errors };
    });

    if (firstInvalid) {
      (firstInvalid as HTMLElement).focus();
      return false;
    }
    return true;
  }

  function goToStep(next: number) {
    trackWebsiteEvent("diagnostic_step", { diagnostic: "revenue_audit_v1", step: next + 1, total_steps: STEPS.length });
    setStep(next);
    window.setTimeout(() => headingRefs.current[next]?.focus(), 60);
  }

  function continueToNextStep() {
    if (!validateStep(step)) return;
    goToStep(Math.min(step + 1, STEPS.length - 1));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Validate every step; jump to the first one that needs attention.
    for (let index = 0; index < STEPS.length; index += 1) {
      if (!validateStep(index)) {
        if (index !== step) setStep(index);
        return;
      }
    }

    setError("");
    setLoading(true);
    setResult(null);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      studio_name: String(form.get("studio_name") || ""),
      website: String(form.get("website") || ""),
      area: String(form.get("area") || ""),
      team_size: Number(form.get("team_size") || 0),
      monthly_revenue: Number(form.get("monthly_revenue") || 0),
      monthly_enquiries: Number(form.get("monthly_enquiries") || 0),
      monthly_bookings: Number(form.get("monthly_bookings") || 0),
      average_booking_value: Number(form.get("average_booking_value") || 0),
      monthly_available_hours: Number(form.get("monthly_available_hours") || 0),
      monthly_booked_hours: Number(form.get("monthly_booked_hours") || 0),
      repeat_client_rate: Number(form.get("repeat_client_rate") || 0),
      cancellation_rate: Number(form.get("cancellation_rate") || 0),
      no_show_rate: Number(form.get("no_show_rate") || 0),
      primary_problem: String(form.get("primary_problem") || ""),
      marketing_consent: form.get("marketing_consent") === "on",
      consent: form.get("consent") === "on",
      website_honeypot: String(form.get("website_honeypot") || ""),
      source_context: {
        source: search.source || "direct",
        visibility_score: search.score || null,
        weakest_area: search.weakest || null,
        visibility_gaps: search.gaps || null,
      },
    };

    try {
      // Use a CORS-simple content type. The Edge Function already parses the body
      // with req.json(), so this avoids a browser OPTIONS preflight entirely.
      const response = await fetch(AUDIT_URL, {
        method: "POST",
        mode: "cors",
        headers: { "content-type": "text/plain;charset=UTF-8" },
        body: JSON.stringify(payload),
      });

      const raw = await response.text();
      let data: any = null;
      try {
        data = JSON.parse(raw);
      } catch {
        throw new Error(`The audit service returned an invalid response (${response.status}).`);
      }
      if (!response.ok || !data.ok) throw new Error(data.error || "The audit could not be generated.");
      setResult(data as Result);
      trackWebsiteEvent("diagnostic_result_viewed", { diagnostic: "revenue_audit_v1" });
      trackWebsiteEvent("diagnostic_completed", {
        diagnostic: "revenue_audit_v1",
        primary_opportunity: String(data?.estimate?.primary_opportunity || "unknown"),
        score: Number(data?.estimate?.score || 0),
      });
      window.setTimeout(() => document.getElementById("audit-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (err) {
      trackWebsiteEvent("form_error", { form: "revenue_audit_v1", reason: "submission_failed" });
      setError(err instanceof Error ? err.message : "The audit could not be generated. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const maxFinding = result ? Math.max(...result.findings.map((finding) => finding.annual_high), 1) : 1;

  return (
    <PublicShell>
      <ResourceBreadcrumb kind="tool" title="Free Studio Growth Check" />
      <section className="brand-dark cinematic-hero hero-ambient relative overflow-hidden border-b border-border">
        <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink-deep/30 to-ink-deep" />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 md:px-6 md:pb-14 md:pt-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-mint">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Free Studio Growth Check
            </div>
            <h1 className="mt-6 text-balance font-display text-4xl font-black leading-[1.02] tracking-tight text-ice md:text-6xl">
              Find where your studio could improve next.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Three short steps using your monthly figures. You get an immediate opportunity estimate across
              capacity, enquiries, cancellations and repeat clients — a starting point for investigation, not
              verified lost income and not a prediction.
            </p>
            {search.source === "visibility-scorecard" ? (
              <div className="glow-card mt-6 rounded-2xl border border-mint/25 bg-mint/5 p-5 text-sm leading-relaxed text-muted-foreground">
                <b className="text-ice">Visibility Scorecard context carried forward.</b>{" "}
                {search.score ? `Score: ${search.score}/100.` : ""}{" "}
                {search.weakest ? `Weakest area: ${search.weakest.replace(/-/g, " ")}.` : ""}
                <span className="mt-2 block text-xs">
                  You will not need to re-enter that diagnostic result; it is attached to this Growth Check submission.
                </span>
              </div>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-2.5 text-sm text-muted-foreground">
              {["Built for studios with 3+ artists", "Result shown immediately", "No payment required"].map((item) => (
                <span key={item} className="rounded-full border border-border px-3.5 py-2">✓ {item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:px-6 lg:grid-cols-[1fr_320px] lg:py-14">
        <form
          ref={formRef}
          noValidate
          onSubmit={submit}
          onFocusCapture={() => {
            if (!started.current) {
              started.current = true;
              trackWebsiteEvent("diagnostic_started", { diagnostic: "revenue_audit_v1" });
            }
          }}
          onInput={(event) => {
            const target = event.target as HTMLInputElement | HTMLSelectElement;
            if (target.name && fieldErrors[target.name]) {
              setFieldErrors((current) => {
                const next = { ...current };
                delete next[target.name];
                return next;
              });
            }
          }}
          className="glow-card rounded-3xl border border-border bg-ink p-6 md:p-9"
        >
          {/* Progress */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint" aria-live="polite">
                Step {step + 1} of {STEPS.length} · {STEPS[step].title}
              </p>
              <p className="text-xs font-semibold text-muted-foreground">Free · a few minutes</p>
            </div>
            <div
              className="mt-3 h-1.5 overflow-hidden rounded-full bg-border/60"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={STEPS.length}
              aria-valuenow={step + 1}
              aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step].title}`}
            >
              <div
                className="growth-check-progress h-full rounded-full bg-mint"
                style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              />
            </div>
            <ol className="mt-4 grid grid-cols-3 gap-2">
              {STEPS.map((item, index) => (
                <li key={item.number}>
                  <button
                    type="button"
                    disabled={index >= step}
                    onClick={() => goToStep(index)}
                    aria-current={index === step ? "step" : undefined}
                    className={`flex min-h-11 w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-bold transition ${
                      index === step
                        ? "border-mint/60 bg-mint/10 text-ice"
                        : index < step
                          ? "border-border text-mint hover:border-mint"
                          : "border-border/60 text-muted-foreground"
                    }`}
                  >
                    <span className="font-mono text-xs">{index < step ? "✓" : item.number}</span>
                    <span className="hidden sm:inline">{item.title}</span>
                    <span className="sm:hidden">{item.short}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* Step 1 — Studio basics */}
          <div hidden={step !== 0} className={step === 0 ? "growth-check-step mt-9" : undefined}>
            <h2
              ref={(element) => { headingRefs.current[0] = element; }}
              tabIndex={-1}
              className="font-display text-2xl font-black text-ice outline-none"
            >
              Tell us about the studio.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Just enough to put your figures in context. Your email comes last, with the result.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field
                label="Studio name"
                name="studio_name"
                placeholder="e.g. Northlight Tattoo Co."
                autoComplete="organization"
                why="So your result is addressed to the right studio."
                error={fieldErrors.studio_name}
                required
              />
              <Field
                label="Your name"
                name="name"
                placeholder="e.g. Alex Morgan"
                autoComplete="name"
                why="So we know who the result belongs to."
                error={fieldErrors.name}
                required
              />
              <Field
                label="Artists"
                name="team_size"
                type="number"
                min="3"
                max="100"
                placeholder="e.g. 5"
                why="Capacity only makes sense against team size. This check is built for 3+ artists."
                error={fieldErrors.team_size}
                required
              />
              <Field
                label="Town / city"
                name="area"
                placeholder="e.g. Brighton"
                autoComplete="address-level2"
                why="Optional. Local context helps interpret visibility and demand."
                error={fieldErrors.area}
              />
              <Field
                label="Website"
                name="website"
                placeholder="e.g. https://yourstudio.co.uk"
                autoComplete="url"
                why="Optional. It helps us understand your booking route if you ask for follow-up."
                error={fieldErrors.website}
              />
            </div>
          </div>

          {/* Step 2 — Your numbers */}
          <div hidden={step !== 1} className={step === 1 ? "growth-check-step mt-9" : undefined}>
            <h2
              ref={(element) => { headingRefs.current[1] = element; }}
              tabIndex={-1}
              className="font-display text-2xl font-black text-ice outline-none"
            >
              Use your average month.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Use the same representative month across all fields. Approximate figures produce approximate
              results. The estimate needs a figure for each field, so use your best average rather than entering
              zero for something you do not know — and treat the result as a starting point, not a measurement.
            </p>

            <h3 className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-mint">Economics</h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Field
                label="Monthly studio revenue (£)"
                name="monthly_revenue"
                type="number"
                min="1"
                placeholder="e.g. 30000"
                why="Sets the scale every opportunity is measured against."
                error={fieldErrors.monthly_revenue}
                required
              />
              <Field
                label="Monthly enquiries"
                name="monthly_enquiries"
                type="number"
                min="1"
                placeholder="e.g. 120"
                why="Shows how much demand reaches the studio each month."
                error={fieldErrors.monthly_enquiries}
                required
              />
              <Field
                label="Monthly bookings"
                name="monthly_bookings"
                type="number"
                min="1"
                placeholder="e.g. 60"
                why="Compared with enquiries, this estimates conversion."
                error={fieldErrors.monthly_bookings}
                required
              />
              <Field
                label="Average booking value (£)"
                name="average_booking_value"
                type="number"
                min="1"
                placeholder="e.g. 500"
                why="Turns missed bookings into an estimated value."
                error={fieldErrors.average_booking_value}
                required
              />
              <Field
                label="Available artist hours / month"
                name="monthly_available_hours"
                type="number"
                min="1"
                placeholder="e.g. 800"
                why="The diary capacity your team could sell."
                error={fieldErrors.monthly_available_hours}
                required
              />
              <Field
                label="Booked artist hours / month"
                name="monthly_booked_hours"
                type="number"
                min="1"
                placeholder="e.g. 600"
                why="Compared with available hours, this estimates unused capacity."
                error={fieldErrors.monthly_booked_hours}
                required
              />
            </div>

            <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-mint">Between bookings</h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Field
                label="Repeat-client rate (%)"
                name="repeat_client_rate"
                type="number"
                min="0"
                max="100"
                placeholder="e.g. 35"
                why="Estimates how much demand returns without new marketing."
                error={fieldErrors.repeat_client_rate}
                required
              />
              <Field
                label="Cancellation rate (%)"
                name="cancellation_rate"
                type="number"
                min="0"
                max="100"
                placeholder="e.g. 5"
                why="Cancelled time is capacity that rarely resells at short notice."
                error={fieldErrors.cancellation_rate}
                required
              />
              <Field
                label="No-show rate (%)"
                name="no_show_rate"
                type="number"
                min="0"
                max="100"
                placeholder="e.g. 2"
                why="No-shows are booked hours that produce nothing."
                error={fieldErrors.no_show_rate}
                required
              />
              <div>
                <label htmlFor="primary_problem" className="text-sm font-semibold text-ice">
                  Biggest concern
                </label>
                <select
                  id="primary_problem"
                  name="primary_problem"
                  className="mt-2 min-h-12 w-full rounded-xl border border-border bg-ink-deep px-4 py-3 font-normal text-ice outline-none transition focus:border-mint"
                >
                  <option value="capacity">Empty / underused artist time</option>
                  <option value="conversion">Enquiries not becoming bookings</option>
                  <option value="cancellation">Cancellations / no-shows</option>
                  <option value="retention">Clients not returning</option>
                  <option value="pricing">Pricing / average booking value</option>
                  <option value="unknown">I&apos;m not sure</option>
                </select>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  “I&apos;m not sure” is a valid answer — that is what the check is for.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 — Email and consent */}
          <div hidden={step !== 2} className={step === 2 ? "growth-check-step mt-9" : undefined}>
            <h2
              ref={(element) => { headingRefs.current[2] = element; }}
              tabIndex={-1}
              className="font-display text-2xl font-black text-ice outline-none"
            >
              Where should we send the result?
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="e.g. you@yourstudio.co.uk"
                autoComplete="email"
                why="Your result is shown immediately and followed up by email."
                error={fieldErrors.email}
                required
              />
            </div>

            <div className="mt-6 rounded-2xl border border-mint/20 bg-mint/5 p-5">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Your result is generated from the figures you provide. We clearly distinguish an estimate from
                  verified studio data, and no payment is required.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              We use your contact details and studio figures to prepare and follow up your check.{" "}
              <a className="font-bold text-mint underline" href="/privacy">
                Read how we handle your information
              </a>
              .
            </p>

            <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
              <input name="website_honeypot" tabIndex={-1} autoComplete="off" />
            </div>

            <label className="mt-4 flex min-h-11 cursor-pointer items-start gap-3 py-2 text-sm text-muted-foreground">
              <input
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#00e5d1]"
                type="checkbox"
                name="consent"
                required
                aria-invalid={fieldErrors.consent ? true : undefined}
                aria-describedby={fieldErrors.consent ? "consent-error" : undefined}
              />
              <span>
                I agree to INKSIGHTS using these details to generate and follow up this Studio Growth Check.{" "}
                <b className="text-mint">Required.</b>
              </span>
            </label>
            {fieldErrors.consent ? (
              <p id="consent-error" role="alert" className="text-sm font-semibold text-red-300">
                {fieldErrors.consent}
              </p>
            ) : null}

            <label className="mt-2 flex min-h-11 cursor-pointer items-start gap-3 py-2 text-sm text-muted-foreground">
              <input className="mt-0.5 h-5 w-5 shrink-0 accent-[#00e5d1]" type="checkbox" name="marketing_consent" />
              <span>Send me occasional INKSIGHTS growth insights. Optional; you can still receive your result without this.</span>
            </label>
          </div>

          {/* Step navigation — one primary action per step */}
          <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="outline-button inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-6 py-3 font-bold text-ice transition hover:border-mint hover:text-mint"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
              </button>
            ) : null}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={continueToNextStep}
                className="shine-button inline-flex min-h-12 items-center gap-2 rounded-full bg-mint px-7 py-3 font-bold text-ink-deep transition hover:bg-mint-soft"
              >
                Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                disabled={loading}
                className="shine-button inline-flex min-h-12 items-center gap-2 rounded-full bg-mint px-7 py-3 font-bold text-ink-deep transition hover:bg-mint-soft disabled:cursor-wait disabled:opacity-60"
                type="submit"
              >
                {loading ? "Calculating…" : "Get my free Growth Check"}{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <p className="text-sm text-muted-foreground">
              {step === 0 && "Next: your average-month figures."}
              {step === 1 && "Next: email and consent, then your result."}
              {step === 2 && "Your estimate appears on this page straight away."}
            </p>
          </div>
          {error && (
            <p role="alert" className="mt-4 text-sm font-semibold text-red-300">
              {error}
            </p>
          )}
        </form>

        <aside className="glow-card h-max rounded-3xl border border-border bg-ink p-6 lg:sticky lg:top-24">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">What you receive</p>
          <h2 className="mt-2 font-display text-2xl font-black text-ice">A commercial starting point.</h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <li>01 — Estimated annual opportunity range</li>
            <li>02 — Largest modelled opportunity</li>
            <li>03 — Breakdown across four operating areas</li>
            <li>04 — Three practical next actions</li>
            <li>05 — Clear boundary between estimates and verified data</li>
          </ul>
          <div className="mt-6 rounded-2xl border border-border bg-ink-deep p-4 text-xs leading-relaxed text-muted-foreground">
            <b className="text-ice">Important:</b> This is an estimate based on your answers, not a financial audit
            or a record of lost revenue. The £395 Studio Intelligence Audit investigates the available evidence;
            missing data remains a limitation.
          </div>
        </aside>
      </section>

      {result && (
        <section id="audit-result" className="border-t border-border bg-ink">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-6 md:py-20">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Your Studio Growth Check</p>
              <h2 className="mt-3 text-balance font-display text-4xl font-black tracking-tight text-ice md:text-6xl">
                Estimated opportunity:{" "}
                <span className="hero-title-accent num-display">
                  <FormattedNumber value={currency(result.estimate.annual_low)} />–<FormattedNumber value={currency(result.estimate.annual_high)} />
                </span>{" "}
                / year
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                The largest estimated opportunity in your inputs — your top constraint to investigate — is{" "}
                <b className="text-ice">{result.estimate.primary_opportunity}</b>. This is a modelled estimate from
                the figures you supplied, not verified lost income.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {result.findings.map((finding, index) => (
                <div key={finding.label} className="glow-card rounded-2xl border border-border bg-ink-deep p-5">
                  <p className="text-sm font-bold text-ice">
                    {finding.label}
                    {index === 0 ? (
                      <span className="ml-2 rounded-full bg-mint/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-mint">
                        Top constraint
                      </span>
                    ) : null}
                  </p>
                  <p className="num-display mt-3 font-display text-2xl font-black text-mint">
                    <FormattedNumber value={currency(finding.annual_low)} />–<FormattedNumber value={currency(finding.annual_high)} />
                  </p>
                  <div
                    className="mt-4 h-2 overflow-hidden rounded-full bg-border/60"
                    role="img"
                    aria-label={`${finding.label}: estimated annual opportunity ${currency(finding.annual_low)} to ${currency(finding.annual_high)}`}
                  >
                    <div
                      className="signal-bar-fill h-full rounded-full"
                      style={
                        {
                          "--signal-score": `${Math.max(4, Math.round((finding.annual_high / maxFinding) * 100))}%`,
                          "--signal-delay": `${index * 120}ms`,
                        } as CSSProperties
                      }
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">estimated annual opportunity</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_.8fr]">
              <div className="glow-card rounded-2xl border border-border bg-ink-deep p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">What to do next</p>
                <ol className="mt-5 space-y-4">
                  {result.recommendations.map((item, i) => (
                    <li key={item} className="flex gap-4 text-sm leading-relaxed text-muted-foreground">
                      <span className="font-mono text-mint">0{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="glow-card rounded-2xl border border-mint/20 bg-mint/5 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">
                  Replace estimates with a structured audit
                </p>
                <h3 className="mt-2 font-display text-2xl font-black text-ice">Studio Intelligence Audit — £395</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A paid commercial diagnosis covering visibility, competitors, the customer journey, the top three
                  commercial opportunities, prioritised recommendations and a 90-day action plan.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    data-analytics-skip=""
                    onClick={() =>
                      trackWebsiteEvent("cta_clicked", { cta: "growth_check_to_paid_audit", offer: "studio_intelligence_audit" })
                    }
                    href={`/offers/studio-intelligence-audit?lead_id=${encodeURIComponent(result.lead_id || "")}&audit_id=${encodeURIComponent(result.audit_id || "")}`}
                    className="shine-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-bold text-ink-deep"
                  >
                    See what the £395 audit includes <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/contact?topic=studio-intelligence-audit"
                    className="outline-button inline-flex min-h-12 items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-bold text-ice hover:border-mint hover:text-mint"
                  >
                    Ask a question first
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  No obligation to buy. The audit is the recommended next step when the question is wider than one
                  number in this estimate.
                </p>
              </div>
            </div>
            <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">{result.disclaimer}</p>
          </div>
        </section>
      )}
    </PublicShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  min,
  max,
  why,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: string;
  max?: string;
  why?: string;
  error?: string;
  autoComplete?: string;
}) {
  const describedBy = [why ? `${name}-why` : null, error ? `${name}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold text-ice">
        {label}
        {required && <span className="ml-1 text-mint" aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        className={`mt-2 min-h-12 w-full rounded-xl border bg-ink-deep px-4 py-3 font-normal text-ice outline-none transition focus:border-mint ${
          error ? "border-red-400/70" : "border-border"
        }`}
        name={name}
        type={type}
        inputMode={type === "number" ? "decimal" : undefined}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {why ? (
        <p id={`${name}-why`} className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {why}
        </p>
      ) : null}
      {error ? (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm font-semibold text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
