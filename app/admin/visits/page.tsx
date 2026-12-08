import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminVisitsPage() {
  const [visits, totalVisits] = await Promise.all([
    prisma.visit.findMany({ orderBy: { createdAt: "desc" }, take: 40 }),
    prisma.visit.count(),
  ]);

  return (
    <section>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Visitor Activity{" "}
        <span className="text-lg font-normal text-[#5c5e62]">
          (latest 40 · {totalVisits} total)
        </span>
      </h1>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#e2e3e3] text-left text-[#5c5e62]">
              <th className="py-3 pr-4 font-medium">Time</th>
              <th className="py-3 pr-4 font-medium">Page</th>
              <th className="py-3 pr-4 font-medium">Country</th>
              <th className="py-3 pr-4 font-medium">Source</th>
              <th className="py-3 pr-4 font-medium">Referrer</th>
            </tr>
          </thead>
          <tbody>
            {visits.map((v) => (
              <tr key={v.id} className="border-b border-[#f0f0f0]">
                <td className="py-3 pr-4">{v.createdAt.toLocaleString()}</td>
                <td className="py-3 pr-4">{v.path}</td>
                <td className="py-3 pr-4">{v.countryCode ?? "—"}</td>
                <td className="py-3 pr-4">
                  {[v.source, v.medium, v.campaign]
                    .filter(Boolean)
                    .join(" · ") || "Direct"}
                </td>
                <td className="py-3 pr-4">{v.referrer ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visits.length === 0 && (
          <p className="mt-4 text-sm text-[#5c5e62]">No visits recorded yet.</p>
        )}
      </div>

      <p className="mt-4 max-w-[600px] text-xs text-[#5c5e62]">
        Visitor analytics avoid storing raw IP addresses. User agent and country
        headers may still be personal data; set and publish an appropriate
        privacy notice before launch.
      </p>
    </section>
  );
}
