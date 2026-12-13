import Link from "next/link";

export function SiteFooter() {
  <footer className="site-footer">
    <Link className="wordmark" href="/">
      TESLA<span>®</span>
    </Link>
    <p>2026 TESLA. Designed for the road ahead.</p>
    <div>
      <a href="mailto:concierge@example.com">Contact</a>
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
    </div>
  </footer>;
}
