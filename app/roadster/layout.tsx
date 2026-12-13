import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { VisitTracker } from "@/components/visit-tracker";
import { clerkAppearance } from "@/lib/clerk-appearance";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Roadster – Electric Sports Car | Tesla",
  description:
    "Meet Roadster, an all-electric supercar with record-setting performance and aerodynamic efficiency.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider afterSignOutUrl="/roadster" appearance={clerkAppearance}>
          <Suspense fallback={null}>
            <VisitTracker />
          </Suspense>
          <SiteHeader />
          {children}
          <footer className="site-footer">
            <Link className="wordmark" href="/roadster">
              TESLA<span>®</span>
            </Link>
            <p>2026 TESLA. Designed for the road ahead.</p>
            <div>
              <a href="mailto:concierge@example.com">Contact</a>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
