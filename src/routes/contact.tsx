import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Mail, MessageSquareText, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/interactive-home";
import { PageHero, PublicShell } from "@/components/public-site";
import { supabase } from "@/integrations/supabase/client";
import { trackWebsiteEvent } from "@/lib/website-events";

const CANONICAL_URL = "https://getinksights.co.uk/contact";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    topic: typeof search.topic === "string" ? search.topic : undefined,
  }),
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact INKSIGHTS" },
      {
        name: "description",
        content:
          "Contact INKSIGHTS about tattoo studio growth, existing-client support, billing, cancellations, partnerships or website support.",
      },
      { property: "og:title", content: "Contact INKSIGHTS" },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

const topics = [
  ["existing-client-support", "Existing client support"],
  ["billing-cancellation", "Billing, subscription or cancellation"],
  ["72-hour-visibility-fix", "72-Hour Visibility Fix"],
  ["primary-constraint-programme", "Primary Constraint Programme"],
  ["visibility-watch", "Ongoing visibility monitoring"],
  ["growth-check", "Studio Growth Check or recommendation"],
  ["studio-intelligence-audit", "£395 Studio Intelligence Audit — founding place"],
  ["partnership", "Tattoo-industry business, partnership or research"],
  ["website-support", "Website or technical issue"],
  ["privacy-data-request", "Privacy or data request"],
  ["media", "Media or research"],
  ["other", "Other"],
] as const;

type FieldErrors = Partial<
  Record<"name" | "email" | "topic" | "message" | "consent", string>
>;

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!String(form.get("name") || "").trim()) errors.name = "Please add your name.";
  const email = String(form.get("email") || "").trim();
  if (!email) errors.email = "Please add your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "That email does not look complete — check it and try again.";
  if (!String(form.get("topic") || "")) errors.topic = "Please choose a topic.";
  if (String(form.get("message") || "").trim().length < 10)
    errors.message = "Please add a little more detail (at least 10 characters).";
  if (form.get("consent") !== "on")
    errors.consent = "Please tick the consent box so we can respond to your enquiry.";
  return errors;
}

function ContactPage() {
  const search = Route.useSearch();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [topic, setTopic] = useState(search.topic || "");
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const errors = validate(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("idle");
      const first = Object.keys(errors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }
    setStatus("sending");
    setError(null);
    const { data, error: functionError } = await supabase.functions.invoke("public-contact-intake", {
      body: {
        name: String(form.get("name") || ""),
        email: String(form.get("email") || ""),
        studio_name: String(form.get("studio_name") || ""),
        location: String(form.get("location") || ""),
        phone: String(form.get("phone") || ""),
        website: String(form.get("website") || ""),
        topic: String(form.get("topic") || ""),
        message: String(form.get("message") || ""),
        consent: form.get("consent") === "on",
        company_url: String(form.get("company_url") || ""),
        page_path: window.location.pathname,
        referrer: document.referrer || null,
      },
    });

    if (functionError || !data?.ok) {
      setStatus("error");
      setError(
        functionError?.message ||
          data?.error ||
          "The message could not be recorded. Email contact@getinksights.co.uk instead.",
      );
      trackWebsiteEvent("form_error", { form: "contact", reason: "submission_failed" });
      return;
    }
    trackWebsiteEvent("contact_submitted", { topic: String(form.get("topic") || "unknown") });
    setStatus("done");
  }

  return (
    <PublicShell>
      <PageHero
        compact
        eyebrow="Contact INKSIGHTS"
        title={<>Tell us what you want to improve.</>}
        description={
          <>
            Ask about a service, an existing engagement or a tattoo-industry partnership. Studio
            owners with 3+ artists can start with the free Studio Growth Check. Smaller studios and
            other tattoo businesses can use this form to discuss fit.
          </>
        }
      />

      <section className="border-b border-border bg-ink-deep">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
          {/* Form first — above the fold on every screen size */}
          <Reveal>
            <div className="glow-card rounded-3xl border border-border bg-ink p-6 md:p-9">
              {status === "done" ? (
                <div className="flex min-h-[480px] flex-col justify-center" role="status">
                  <CheckCircle2 className="h-12 w-12 text-mint" aria-hidden="true" />
                  <h2 className="mt-6 font-display text-4xl font-black text-ice">Message recorded.</h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                    INKSIGHTS will review the message and reply using the email provided. No payment
                    or booking has been created.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-4">
                    <a
                      href="/studio-growth-check"
                      className="shine-button inline-flex min-h-14 items-center justify-center rounded-full bg-mint px-8 py-4 font-bold text-ink-deep transition hover:bg-mint-soft"
                    >
                      Run the free Growth Check
                    </a>
                    <a
                      href="/resources"
                      className="outline-button inline-flex min-h-14 items-center justify-center rounded-full border border-border px-8 py-4 font-bold text-ice transition hover:border-mint hover:text-mint"
                    >
                      Browse resources
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={submit}
                  noValidate
                  onFocusCapture={() => {
                    if (!started.current) {
                      started.current = true;
                      trackWebsiteEvent("contact_started", { form: "contact" });
                    }
                  }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">
                      Secure contact form
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-black text-ice">
                      What do you need help with?
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      We will review your enquiry and reply by email. Sending this form creates no
                      payment or booking.
                    </p>
                  </div>

                  {topic === "studio-intelligence-audit" ? (
                    <p className="rounded-2xl border border-mint/35 bg-mint/5 p-4 text-sm leading-relaxed text-muted-foreground">
                      <strong className="text-ice">Requesting a founding place:</strong> five places
                      at £395, no VAT added, then £595. Places are confirmed by enquiry first — no
                      payment is taken on this page. Tell us about your studio and we will reply by
                      email.
                    </p>
                  ) : null}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" required error={fieldErrors.name} errorId="contact-name-error">
                      <input
                        name="name"
                        required
                        autoComplete="name"
                        className="form-control"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                      />
                    </Field>
                    <Field label="Email" required error={fieldErrors.email} errorId="contact-email-error">
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="form-control"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                      />
                    </Field>
                    <Field label="Studio or business name">
                      <input name="studio_name" autoComplete="organization" className="form-control" />
                    </Field>
                    <Field label="Town / city">
                      <input name="location" autoComplete="address-level2" className="form-control" />
                    </Field>
                    <Field label="Phone (optional)">
                      <input name="phone" type="tel" autoComplete="tel" className="form-control" />
                    </Field>
                    <Field label="Website (optional)">
                      <input
                        name="website"
                        type="url"
                        autoComplete="url"
                        placeholder="https://"
                        className="form-control"
                      />
                    </Field>
                    <Field label="Topic" required error={fieldErrors.topic} errorId="contact-topic-error">
                      <select
                        name="topic"
                        required
                        value={topic}
                        onChange={(event) => setTopic(event.target.value)}
                        className="form-control"
                        aria-invalid={Boolean(fieldErrors.topic)}
                        aria-describedby={fieldErrors.topic ? "contact-topic-error" : undefined}
                      >
                        <option value="">Select a topic</option>
                        {topics.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Message" required error={fieldErrors.message} errorId="contact-message-error">
                    <textarea
                      name="message"
                      required
                      minLength={10}
                      rows={7}
                      className="form-control resize-y"
                      placeholder="Include the studio, relevant links or references, what happened and the outcome you need. Do not include passwords, full card details, private API keys or verification codes."
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    />
                  </Field>

                  <div className="hidden" aria-hidden="true">
                    <label>
                      Company URL
                      <input name="company_url" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  <div>
                    <label className="flex min-h-12 items-start gap-3 rounded-2xl border border-border bg-ink-deep p-4 text-sm leading-relaxed text-muted-foreground">
                      <input
                        name="consent"
                        type="checkbox"
                        required
                        className="mt-1 h-5 w-5 shrink-0 accent-[var(--mint)]"
                        aria-invalid={Boolean(fieldErrors.consent)}
                        aria-describedby={fieldErrors.consent ? "contact-consent-error" : undefined}
                      />
                      <span>
                        I agree that INKSIGHTS may store and use these details to respond to this
                        enquiry. <span className="text-mint">Required.</span>
                      </span>
                    </label>
                    {fieldErrors.consent ? (
                      <p id="contact-consent-error" role="alert" className="mt-2 text-sm font-semibold text-red-300">
                        {fieldErrors.consent}
                      </p>
                    ) : null}
                  </div>

                  {error ? (
                    <p role="alert" className="rounded-2xl border border-red-400/35 bg-red-400/10 p-4 text-sm text-red-200">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="shine-button inline-flex min-h-14 items-center justify-center rounded-full bg-mint px-8 py-4 font-bold text-ink-deep transition hover:bg-mint-soft disabled:opacity-60"
                  >
                    {status === "sending" ? "Recording message…" : "Send message"}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Messages are stored securely for response and operational follow-up. They are not
                    sold to advertisers.{" "}
                    <a href="/privacy" className="font-bold text-mint transition hover:text-mint-soft">
                      Read the privacy notice
                    </a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct routes */}
          <div className="space-y-5">
            <Reveal delay={60}>
              <article className="glow-card rounded-3xl border border-mint/20 bg-ink p-6 md:p-7">
                <Mail className="h-7 w-7 text-mint" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-black text-ice">Email INKSIGHTS directly</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Use the address that best matches your question. The secure form is also available
                  for every enquiry.
                </p>
                <div className="mt-5 space-y-4 text-sm">
                  {[
                    ["General enquiries and support", "contact@getinksights.co.uk"],
                    ["Sales, services and proposals", "commercial@getinksights.co.uk"],
                    ["Research, reports and intelligence", "intelligence@getinksights.co.uk"],
                    ["Founder enquiries", "daniel@getinksights.co.uk"],
                  ].map(([label, email]) => (
                    <div key={email} className="min-w-0">
                      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                      <a
                        className="inline-flex min-h-12 items-center break-all font-semibold text-mint transition hover:text-mint-soft"
                        href={`mailto:${email}`}
                      >
                        {email}
                      </a>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal delay={100}>
              <article className="glow-card rounded-3xl border border-border bg-ink p-6 md:p-7">
                <MessageSquareText className="h-7 w-7 text-mint" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-black text-ice">Not sure where to start?</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  The free Studio Growth Check uses your monthly figures to estimate possible
                  opportunities. If you do not have those figures, explain the situation in the form
                  instead.
                </p>
                <a
                  href="/studio-growth-check"
                  className="shine-button mt-5 inline-flex min-h-14 items-center justify-center rounded-full bg-mint px-8 py-4 text-sm font-bold text-ink-deep transition hover:bg-mint-soft"
                >
                  Start the free Studio Growth Check
                </a>
              </article>
            </Reveal>

            <Reveal delay={140}>
              <article className="glow-card rounded-3xl border border-border bg-ink p-6 md:p-7">
                <ShieldCheck className="h-7 w-7 text-mint" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-black text-ice">Existing clients</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Review billing, cancellation, delivery and technical support guidance before
                  submitting a message.
                </p>
                <a
                  href="/support"
                  className="outline-button mt-5 inline-flex min-h-14 items-center justify-center rounded-full border border-border px-8 py-4 text-sm font-bold text-ice transition hover:border-mint hover:text-mint"
                >
                  Open customer support
                </a>
                <h2 className="mt-8 font-display text-2xl font-black text-ice">Tattoo-industry businesses</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Suppliers, product brands, software providers, educators and event organisers have
                  different commercial questions from studio owners. Choose the partnership topic and
                  describe the audience, question and decision you need help with. Scope and fit are
                  considered separately.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

function Field({
  label,
  required,
  error,
  errorId,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  errorId?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-ice">
        {label}
        {required ? <span className="text-mint"> *</span> : null}
      </span>
      {children}
      {error ? (
        <span id={errorId} role="alert" className="mt-2 block text-sm font-semibold text-red-300">
          {error}
        </span>
      ) : null}
    </label>
  );
}
