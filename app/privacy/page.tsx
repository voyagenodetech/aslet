export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <p className="eyebrow dark">
        <span className="eyebrow-line" /> LEGAL
      </p>
      <h1>Privacy notice</h1>
      <p>
        <strong>Launch draft — customize before publishing.</strong> This
        starter captures information submitted in an allocation enquiry (name,
        email, phone, country, selected vehicle and plan) and limited visit
        context (page path, referrer host, campaign tags, country header and
        browser user-agent). It does not store raw IP addresses.
      </p>
      <h2>How information is used</h2>
      <p>
        Enquiry information is used to respond to requests and administer
        allocations. Visit context is used to understand site traffic.
        Information is available to authorized administrators through the
        protected admin area.
      </p>
      <h2>Retention and rights</h2>
      <p>
        Set a retention schedule, contact address, legal basis and data rights
        process appropriate to your operating region before launch. Contact{" "}
        <a href="mailto:privacy@example.com">privacy@example.com</a> with
        privacy questions.
      </p>
      <h2>Third-party services</h2>
      <p>
        Production deployments may use Clerk for administrator authentication, a
        hosting provider for the site and Postgres for storage. Add the actual
        providers, transfers, retention periods and opt-out controls to this
        notice.
      </p>
    </main>
  );
}
