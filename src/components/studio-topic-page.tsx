import type { ReactNode } from "react";
import { CtaSection, JsonLd, PageHero, PublicShell, SectionHeading, SourceList } from "@/components/public-site";
import { GuideContentsRail, GuideKeyTakeaways, ResourceBreadcrumb } from "@/components/resource-templates";

export type StudioTopicSource = {
  label: string;
  href: string;
  note?: string;
};

export type StudioTopicRelatedLink = {
  href: string;
  label: string;
  description: string;
};

export type StudioTopicFaq = {
  question: string;
  answer: string;
};

export type StudioTopic = {
  canonical: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: ReactNode;
  updated: string;
  updatedLabel?: string;
  sections: Array<{ id?: string; title: string; body: ReactNode; bullets?: string[] }>;
  sources?: StudioTopicSource[];
  related?: StudioTopicRelatedLink[];
  faqs?: StudioTopicFaq[];
  ctaTitle: string;
  ctaDescription: string;
};

function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatUpdatedDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}

export function StudioTopicPage({ topic }: { topic: StudioTopic }) {
  const visibleUpdated = topic.updatedLabel ?? formatUpdatedDate(topic.updated);
  const displayTitle = topic.title.replace(/\s*\|\s*INKSIGHTS\s*$/, "");
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: displayTitle,
    description: topic.description,
    url: topic.canonical,
    mainEntityOfPage: topic.canonical,
    dateModified: topic.updated,
    inLanguage: "en-GB",
    isPartOf: { "@id": "https://getinksights.co.uk/#website" },
    citation: topic.sources?.map((source) => source.href),
    author: {
      "@type": "Organization",
      "@id": "https://getinksights.co.uk/#organization",
      name: "INKSIGHTS",
      url: "https://getinksights.co.uk/about",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://getinksights.co.uk/#organization",
      name: "INKSIGHTS",
      url: "https://getinksights.co.uk/",
      logo: {
        "@type": "ImageObject",
        url: "https://getinksights.co.uk/brand/logo-v3/primary-dark.svg",
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Resources",
        item: "https://getinksights.co.uk/resources",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: displayTitle,
        item: topic.canonical,
      },
    ],
  };

  const faqJsonLd = topic.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: topic.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  const contents = [
    ...topic.sections.map((section) => ({ id: section.id ?? sectionId(section.title), title: section.title })),
    ...(topic.faqs?.length ? [{ id: "frequently-asked-questions", title: "Frequently asked questions" }] : []),
    ...(topic.sources?.length ? [{ id: "sources-heading", title: "Sources and verification" }] : []),
  ];
  // Key takeaways are lifted verbatim from the guide's own section bullets.
  const takeaways = topic.sections
    .map((section) => section.bullets?.[0])
    .filter((item): item is string => Boolean(item))
    .slice(0, 4);

  return (
    <PublicShell>
      <JsonLd data={faqJsonLd ? [articleJsonLd, breadcrumbJsonLd, faqJsonLd] : [articleJsonLd, breadcrumbJsonLd]} />
      <ResourceBreadcrumb kind="guide" title={displayTitle} />
      <PageHero compact eyebrow={topic.eyebrow} title={displayTitle} description={topic.intro}>
        <a
          href="/studio-growth-check"
          className="shine-button inline-flex min-h-12 items-center rounded-full bg-mint px-6 py-3 font-bold text-ink-deep transition hover:bg-mint-soft"
        >
          Run the free Studio Growth Check
        </a>
        <a
          href="/tattoo-studio-visibility-scorecard"
          className="outline-button inline-flex min-h-12 items-center rounded-full border border-border px-6 py-3 font-bold text-ice transition hover:border-mint hover:text-mint"
        >
          Check studio visibility
        </a>
      </PageHero>

      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
          <aside>
            <GuideContentsRail items={contents} updatedLabel={visibleUpdated} />
          </aside>

          <div className="min-w-0">
            <GuideKeyTakeaways items={takeaways} />

            <div className="mt-14 space-y-16">
              {topic.sections.map((section) => {
                const id = section.id ?? sectionId(section.title);
                return (
                  <article key={section.title} id={id} className="scroll-mt-28">
                    <SectionHeading title={section.title} />
                    <div className="guide-body mt-5 space-y-5 text-muted-foreground">
                      <div>{section.body}</div>
                      {section.bullets ? (
                        <ul className="grid gap-3 md:grid-cols-2">
                          {section.bullets.map((item) => (
                            <li
                              key={item}
                              className="glow-card rounded-[24px] border border-border bg-ink p-5 text-[15px] leading-relaxed"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>

            {topic.faqs?.length ? (
              <section id="frequently-asked-questions" className="mt-16 scroll-mt-28 border-t border-border pt-12">
                <SectionHeading
                  eyebrow="Practical answers"
                  title="Frequently asked questions"
                  description="Short answers to common owner questions related to this topic."
                />
                <div className="mt-8 space-y-4">
                  {topic.faqs.map((faq) => (
                    <details key={faq.question} className="glow-card rounded-[24px] border border-border bg-ink p-6">
                      <summary className="flex min-h-11 cursor-pointer items-center font-display text-lg font-bold text-ice">
                        {faq.question}
                      </summary>
                      <p className="guide-body mt-3 text-muted-foreground">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {topic.related?.length ? (
              <section className="mt-16 border-t border-border pt-12">
                <SectionHeading
                  eyebrow="Related INKSIGHTS guides"
                  title="Follow the constraint into the next part of the system."
                  description="These guides connect this topic to the adjacent commercial conditions that influence studio performance."
                />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {topic.related.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="glow-card group rounded-[32px] border border-border bg-ink p-6 transition hover:border-mint md:p-7"
                    >
                      <h3 className="font-display text-lg font-bold text-ice">{link.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{link.description}</p>
                      <span className="mt-4 inline-block text-sm font-bold text-mint">Read the guide →</span>
                    </a>
                  ))}
                </div>
              </section>
            ) : null}

            {topic.sources?.length ? <SourceList sources={topic.sources} /> : null}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-ink-deep">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Need a deeper diagnosis?</p>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              The paid Studio Intelligence Audit combines search visibility with competitor, booking, capacity, retention and revenue evidence. Founding places are confirmed by enquiry first.
            </p>
          </div>
          <a href="/offers/studio-intelligence-audit" className="inline-flex min-h-11 shrink-0 items-center font-bold text-mint hover:text-mint-soft">
            View the Tattoo Studio Intelligence Audit →
          </a>
        </div>
      </section>

      <CtaSection title={topic.ctaTitle} description={topic.ctaDescription} />
    </PublicShell>
  );
}

export function topicHead(topic: StudioTopic) {
  return {
    meta: [
      { title: topic.title },
      { name: "description", content: topic.description },
      { property: "og:title", content: topic.title },
      { property: "og:description", content: topic.description },
      { property: "og:url", content: topic.canonical },
      { property: "og:type", content: "article" },
      { property: "article:modified_time", content: topic.updated },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: topic.canonical }],
  };
}
