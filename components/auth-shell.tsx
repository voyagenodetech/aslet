// components/auth-shell.tsx
import Link from "next/link";

export const SITE_NAME = "TESLA";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="account-shell flex min-h-svh flex-col items-center bg-white px-6 py-10 text-[#171a20]">
      <Link href="/" className="mb-10 text-[17px] font-bold tracking-[0.35em]">
        {SITE_NAME}
      </Link>
      {children}
    </main>
  );
}
