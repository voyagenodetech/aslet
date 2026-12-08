import { prisma } from "@/lib/prisma";
import { formatUSD } from "@/lib/vehicles";
import { updateLeadStatus } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const [leads, totalLeads] = await Promise.all([
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    prisma.lead.count(),
  ]);

  return (
    <section>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Reservation Enquiries{" "}
        <span className="text-lg font-normal text-[#5c5e62]">
          ({totalLeads} total · latest 100)
        </span>
      </h1>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#e2e3e3] text-left text-[#5c5e62]">
              <th className="py-3 pr-4 font-medium">Received</th>
              <th className="py-3 pr-4 font-medium">Client</th>
              <th className="py-3 pr-4 font-medium">Contact</th>
              <th className="py-3 pr-4 font-medium">Country</th>
              <th className="py-3 pr-4 font-medium">Vehicle / plan</th>
              <th className="py-3 pr-4 font-medium">Deposit</th>
              <th className="py-3 pr-4 font-medium">Proof</th>
              <th className="py-3 pr-4 font-medium">Attribution</th>
              <th className="py-3 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id} className="border-b border-[#f0f0f0] align-top">
                <td className="py-3 pr-4">
                  {l.createdAt.toLocaleDateString()}
                </td>
                <td className="py-3 pr-4">
                  {l.firstName} {l.lastName}
                </td>
                <td className="py-3 pr-4">
                  {l.email}
                  <br />
                  {l.phone}
                </td>
                <td className="py-3 pr-4">
                  {l.country}
                  {l.countryCode ? ` · ${l.countryCode}` : ""}
                </td>
                <td className="py-3 pr-4">
                  {l.vehicleSlug}
                  <br />
                  {l.purchaseType.toLowerCase()}
                </td>
                <td className="py-3 pr-4">{formatUSD(l.deposit)}</td>
                <td className="py-3 pr-4">
                  {l.proofUrl ? (
                    <a href={l.proofUrl} target="_blank" className="underline">
                      View
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="py-3 pr-4">
                  {[l.source, l.medium, l.campaign, l.referrer]
                    .filter(Boolean)
                    .join(" · ") || "Direct"}
                </td>
                <td className="py-3 pr-4">
                  <form action={updateLeadStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={l.id} />
                    <select
                      name="status"
                      defaultValue={l.status}
                      aria-label={`Status for ${l.firstName}`}
                      className="border border-[#d0d1d2] px-2 py-1 text-xs"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="CONTACTED">Contacted</option>
                      <option value="VERIFIED">Verified</option>
                      <option value="CLOSED">Closed</option>
                    </select>
                    <button className="border border-[#171a20] px-2 py-1 text-xs">
                      Save
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && (
          <p className="mt-4 text-sm text-[#5c5e62]">No enquiries yet.</p>
        )}
      </div>
    </section>
  );
}
