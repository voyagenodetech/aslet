import { prisma } from "@/lib/prisma";
import { deleteWallet, saveWallet } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminWalletsPage() {
  const wallets = await prisma.wallet.findMany({ orderBy: { network: "asc" } });

  return (
    <section>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Crypto Payment Networks
      </h1>
      <p className="mt-2 max-w-[560px] text-sm text-[#5c5e62]">
        Wallet details appear after a reservation enquiry. Only add addresses
        you control and have independently verified. Never request seed phrases
        or private keys.
      </p>

      <div className="mt-8 flex flex-col gap-3">
        {wallets.map((w) => (
          <div
            key={w.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#e2e3e3] p-4"
          >
            <span>
              <strong>{w.asset}</strong> · {w.network}
            </span>
            <code className="text-xs break-all">{w.address}</code>
            <form action={deleteWallet}>
              <input type="hidden" name="id" value={w.id} />
              <button className="border border-[#171a20] px-3 py-1.5 text-xs">
                Remove
              </button>
            </form>
          </div>
        ))}
      </div>

      <form
        action={saveWallet}
        className="mt-6 grid grid-cols-[1fr_1fr_2fr_auto] gap-3"
      >
        <input
          name="network"
          placeholder="Network (e.g. ETHEREUM)"
          required
          className="border border-[#d0d1d2] p-2 text-sm"
        />
        <input
          name="asset"
          placeholder="Asset (e.g. USDC)"
          required
          className="border border-[#d0d1d2] p-2 text-sm"
        />
        <input
          name="address"
          placeholder="Public wallet address"
          required
          className="border border-[#d0d1d2] p-2 text-sm"
        />
        <button className="border border-[#171a20] px-4 text-xs">
          Save wallet
        </button>
      </form>
    </section>
  );
}
