import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Suspense } from "react";
import { VisitTracker } from "@/components/visit-tracker";
import { clerkAppearance } from "@/lib/clerk-appearance";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelia Academy",
  description: "Aurelia Academy",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider afterSignOutUrl="/" appearance={clerkAppearance}>
          <Suspense fallback={null}>
            <VisitTracker />
          </Suspense>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
