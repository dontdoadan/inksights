import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const CANONICAL_URL = "https://getinksights.co.uk/privacy";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Notice | INKSIGHTS" },
      { name: "description", content: "How INKSIGHTS collects, uses, stores and protects personal information submitted through the website." },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
});

function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal and privacy"
      title="Privacy Notice"
      description="This notice explains how INKSIGHTS handles personal information submitted through the public website, assessments, contact forms and business relationship."
      sections={[
        ["who-controls-the-information", "Who controls the information?"],
        ["information-we-may-collect", "Information we may collect"],
        ["why-we-use-it", "Why we use it"],
        ["automated-qualification", "Automated qualification"],
        ["who-may-process-the-information", "Who may process the information?"],
        ["optional-visitor-tracking-and-live-chat", "Optional visitor tracking and live chat"],
        ["international-transfers", "International transfers"],
        ["how-long-information-is-retained", "How long information is retained"],
        ["security", "Security"],
        ["your-rights", "Your rights"],
        ["marketing-and-advertisers", "Marketing and advertisers"],
        ["changes-to-this-notice", "Changes to this notice"],
      ]}
    >
      <h2 id="who-controls-the-information">Who controls the information?</h2>
      <p>INKSIGHTS is the controller for personal information collected directly through this website. Privacy questions and rights requests can be submitted through the <a href="/contact">INKSIGHTS contact form</a> or by emailing <a href="mailto:contact@getinksights.co.uk">contact@getinksights.co.uk</a>.</p>

      <h2 id="information-we-may-collect">Information we may collect</h2>
      <ul>
        <li>Contact details such as name, email address and telephone number.</li>
        <li>Studio information such as business name, location, website, team size and commercial stage.</li>
        <li>Assessment answers, stated problems, desired outcomes, implementation readiness and booking preferences.</li>
        <li>Messages, support requests, feedback and records of business communication.</li>
        <li>Technical and attribution information such as page path, referrer, campaign parameters, browser information and security fingerprints.</li>
        <li>Consent choices and the date those choices were recorded.</li>
      </ul>

      <h2 id="why-we-use-it">Why we use it</h2>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Data processing services">
        <table>
          <thead><tr><th>Purpose</th><th>Typical lawful basis</th></tr></thead>
          <tbody>
            <tr><td>Provide an assessment, respond to an enquiry or take requested pre-contract steps.</td><td>Contract or steps requested before entering a contract.</td></tr>
            <tr><td>Operate, secure, diagnose and improve the website and lead-routing systems.</td><td>Legitimate interests in running a secure and effective service.</td></tr>
            <tr><td>Maintain business records, prevent duplicate submissions and manage delivery.</td><td>Legitimate interests and legal obligations where applicable.</td></tr>
            <tr><td>Send optional marketing or load marketing tracking technologies.</td><td>Consent, which can be withdrawn.</td></tr>
          </tbody>
        </table>
      </div>

      <p>When you submit information to a pricing or commercial calculator, INKSIGHTS stores the submitted values and returned result to provide the tool, maintain an audit trail and improve future analysis. Self-reported responses remain labelled unverified; aggregate research must not misrepresent them as independently verified market observations. Tool submissions do not automatically subscribe users to marketing.</p>

      <h2 id="automated-qualification">Automated qualification</h2>
      <p>The Studio Growth Check uses assessment answers to calculate scores such as urgency, readiness and commercial fit. The result routes people to a relevant offer, booking request or nurture path. It does not make a legal, employment, credit, medical or similarly significant decision.</p>

      <h2 id="who-may-process-the-information">Who may process the information?</h2>
      <p>INKSIGHTS uses service providers for website hosting, databases, CRM, source control, automation, email, calendar and advertising measurement. Current systems may include Supabase, GitHub, HubSpot, Google services, Zoho SalesIQ, n8n and Meta where enabled. Providers receive only the information needed for their role and are subject to their own security and data-processing terms.</p>

      <h2 id="optional-visitor-tracking-and-live-chat">Optional visitor tracking and live chat</h2>
      <p>With analytics consent, the website loads Zoho SalesIQ from its EU widget endpoint to provide website visitor intelligence and live chat. Zoho may process IP address, device and browser data, pages visited, referral information, identifying cookies and information a visitor voluntarily provides in a chat. Consent can be withdrawn through cookie preferences. We do not intentionally pass form contents or private client records to SalesIQ through its visitor-identification API.</p>

      <h2 id="international-transfers">International transfers</h2>
      <p>Some technology providers may process information outside the United Kingdom. Where this occurs, INKSIGHTS will rely on an appropriate transfer mechanism or the provider's applicable safeguards.</p>

      <h2 id="how-long-information-is-retained">How long information is retained</h2>
      <p>Information is kept only while it is needed for the stated purpose, an active relationship, security, record keeping or a legal requirement. Unconverted enquiries and assessment records are reviewed periodically and would normally be deleted or anonymised when they are no longer commercially or operationally relevant. A longer period may apply where a contract, dispute, consent record or legal obligation requires it.</p>

      <h2 id="security">Security</h2>
      <p>Public forms submit through server-side validation and rate limiting. Sensitive service credentials are not placed in the browser. Database tables use access controls and row-level security where appropriate. No system is completely risk-free, but access is restricted and changes are version controlled.</p>

      <h2 id="your-rights">Your rights</h2>
      <p>Depending on the circumstances, UK data-protection law may give you rights to access, correct, delete or restrict personal information; object to certain processing; receive portable information; and withdraw consent. You can make a request through the <a href="/contact">INKSIGHTS contact form</a>.</p>
      <p>You may also complain to the Information Commissioner's Office if you believe your information has been handled unlawfully.</p>

      <h2 id="marketing-and-advertisers">Marketing and advertisers</h2>
      <p>INKSIGHTS does not sell personal information to advertisers. Meta Pixel remains disabled until marketing consent is selected. Changing cookie preferences does not affect essential website functions.</p>

      <h2 id="changes-to-this-notice">Changes to this notice</h2>
      <p>This notice may be updated as the service, providers or legal requirements change. The revision date at the top identifies the current version.</p>
    </LegalPage>
  );
}
