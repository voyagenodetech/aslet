import { currentUser } from "@clerk/nextjs/server";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/nav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  if (user.publicMetadata.role !== "admin") redirect("/dashboard");

  return (
    <div className="account-shell min-h-svh bg-white text-[#171a20]">
      <header className="flex h-16 items-center justify-between px-[4%]">
        <span className="text-[17px] font-bold tracking-[0.35em]">ADMIN</span>
        <span className="text-sm text-[#5c5e62]">
          {user.firstName ?? user.emailAddresses[0]?.emailAddress}
        </span>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-8 px-[4%] pt-6 pb-20 md:grid-cols-[250px_1fr] lg:gap-16 lg:pt-12">
        <AdminNav />
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
