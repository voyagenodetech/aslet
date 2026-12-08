import { prisma } from "@/lib/prisma";
import { clerkClient } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const client = await clerkClient();
  const [
    totalLeads,
    totalVisits,
    pending,
    activeVehicles,
    { totalCount: totalUsers },
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.visit.count(),
    prisma.lead.count({ where: { status: "PENDING" } }),
    prisma.vehicle.count({ where: { active: true } }),
    client.users.getUserList({ limit: 1 }),
  ]);

  return (
    <>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Operations overview
      </h1>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <Metric label="Registered users" value={totalUsers} />
        <Metric label="Total enquiries" value={totalLeads} />
        <Metric label="Pending follow-up" value={pending} />
        <Metric label="Recorded visits" value={totalVisits} />
        <Metric label="Active editions" value={activeVehicles} />
      </div>
    </>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[4px] border border-[#e2e3e3] p-6">
      <span className="text-sm text-[#5c5e62]">{label}</span>
      <strong className="mt-2 block text-3xl font-medium">
        {value.toLocaleString()}
      </strong>
    </div>
  );
}
