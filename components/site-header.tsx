import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { CircleHelp, CircleUserRound, Globe2 } from "lucide-react";

// Edit these to your real routes
const navLinks = [
  { href: "/roadster#roadster-performance", label: "Vehicles" },
  { href: "/roadster#roadster-features", label: "Features" },
  { href: "/checkout", label: "Reserve" },
  { href: "/support", label: "Support" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/roadster" className="wordmark" aria-label="Aslet home">
        TESLA
      </Link>
      <nav aria-label="Main navigation">
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <div className="header-icon-links">
          <Link href="/support" aria-label="Support">
            <CircleHelp size={27} strokeWidth={1.8} />
          </Link>
          <button type="button" aria-label="Region and language">
            <Globe2 size={27} strokeWidth={1.8} />
          </button>
          <Show when="signed-out">
            <Link href="/sign-in" aria-label="Account">
              <CircleUserRound size={27} strokeWidth={1.8} />
            </Link>
          </Show>
          <Show when="signed-in">
            <Link href="/dashboard" aria-label="Account">
              <CircleUserRound size={27} strokeWidth={1.8} />
            </Link>
          </Show>
        </div>
        <div className="private-account-actions">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="text-button">Admin sign in</button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <Link href="/admin" className="text-button">
              Admin
            </Link>
            <UserButton />
          </Show>
        </div>
        <Link className="header-cta" href="/checkout">
          Reserve <span>↗</span>
        </Link>
        <span className="market-selector">
          <Globe2 size={25} strokeWidth={1.8} />
          <span>US</span>
        </span>
      </div>
    </header>
  );
}
