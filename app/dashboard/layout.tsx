import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { DashboardNav } from "@/components/dashboard/nav";
import { SITE_NAME } from "@/components/auth-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();
  return (
    <div className="account-shell min-h-svh bg-white text-[#171a20]">
      <header className="flex h-16 items-center justify-between px-[4%]">
        <Link href="/" className="text-[17px] font-bold tracking-[0.35em]">
          {SITE_NAME}
        </Link>
        <UserButton />
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-8 px-[4%] pt-6 pb-20 md:grid-cols-[250px_1fr] lg:gap-16 lg:pt-12">
        <DashboardNav />
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
