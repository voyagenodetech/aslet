"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { formatUSD, type VehicleCard } from "@/lib/vehicles";
import { vehicleImages, DEFAULT_VEHICLE_IMAGE } from "@/lib/vehicles";
import { CheckCircle2, Wallet as WalletIcon } from "lucide-react";
import {
  paymentPlans,
  totalForPlan,
  type PaymentPlan,
} from "@/lib/payment-plan";

type Wallet = {
  network: string;
  address: string;
  asset: string;
  iconUrl?: string | null;
};
type Result = { id: string; wallets: Wallet[] };

// Shared class tokens, so inputs and rows are edited in one place
const inputClass =
  "w-full border border-[#2a2a2a] bg-[#141414] px-3.5 py-3.5 text-[13px] text-white outline-none transition-colors placeholder:text-[#666] focus:border-white";
const sectionTitle = "mb-4 text-xs tracking-[0.12em] text-[#bdbdbd] uppercase";
const summaryRow =
  "flex items-baseline justify-between gap-4 border-t border-[#262626] py-3.5 text-xs text-[#aaa]";

export function CheckoutForm({ vehicles }: { vehicles: VehicleCard[] }) {
  const params = useSearchParams();
  const selected =
    vehicles.find((v) => v.slug === params.get("vehicle")) ?? vehicles[0];
  const [type, setType] = useState(
    params.get("type") === "shareholder" ? "SHAREHOLDER" : "INSTALLMENT",
  );
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          country: formData.get("country"),
          vehicleSlug: selected.slug,
          purchaseType: type,
          utmSource: params.get("utm_source"),
          utmMedium: params.get("utm_medium"),
          utmCampaign: params.get("utm_campaign"),
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error ?? "We could not submit your request. Please try again.",
        );
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  // Prefer the edition's real payment plan; fall back to the vehicle's
  // DB price/deposit for any slug that doesn't have a plan configured yet.
  const plan: PaymentPlan =
    paymentPlans[selected.slug] ??
    ({
      type: "deposit",
      dueToday: selected.deposit,
      wire: Math.max(selected.price - selected.deposit, 0),
      wireDays: 14,
    } satisfies PaymentPlan);

  const totalPrice = totalForPlan(plan);
  const initialDue =
    plan.type === "deposit"
      ? plan.dueToday
      : plan.type === "installments"
        ? plan.deposit
        : plan.amount;

  const allocationText =
    plan.type === "onetime"
      ? `Full payment of ${formatUSD(plan.amount)} due in full. No installment plan is available for this edition.`
      : plan.type === "installments"
        ? `Initial reservation deposit of ${formatUSD(plan.deposit)}, followed by ${plan.installments.length} installments. Remaining schedule confirmed in your purchase agreement.`
        : `Initial reservation deposit of ${formatUSD(plan.dueToday)}. Remaining schedule confirmed in your purchase agreement.`;

  return (
    // keep `roadster-checkout-page`: the dark header/footer CSS targets it
    <div className="roadster-checkout-page min-h-svh bg-black font-tesla text-[#f4f4f4]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[1fr_minmax(360px,0.8fr)] gap-20 px-[6%] pt-32 pb-24 max-lg:grid-cols-1 max-lg:gap-10 max-md:pt-24">
        {/* ------------------------------- FORM ------------------------------- */}
        <section>
          <p className="flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#d2d2d2]">
            <span className="h-px w-7 bg-[#d6aa67]" /> PRIVATE CLIENT SERVICES
          </p>
          <h1 className="mt-5 text-[clamp(36px,4vw,56px)] leading-[1.05] font-normal tracking-[-0.03em]">
            Begin your
            <br />
            <em className="text-[#8f8f8f] not-italic">reservation.</em>
          </h1>
          <p className="mt-5 max-w-[520px] text-[15px] leading-[1.8] text-[#aaa]">
            Share your details and our concierge team will follow up with
            availability, the definitive purchase terms and secure payment
            instructions.
          </p>

          {result ? (
            <div className="mt-8 border border-[#262626] bg-[#0d0d0d]">
              {/* Status header */}
              <div className="flex items-center gap-3 border-b border-[#262626] bg-[#141414] px-6 py-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#1a2e1d] text-[#6fcf7a]">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <h3 className="text-base font-normal text-white">
                    Request received
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#888]">
                    Reference{" "}
                    <span className="font-mono tracking-[0.08em] text-[#d6aa67]">
                      {result.id.slice(-8).toUpperCase()}
                    </span>
                  </p>
                </div>
              </div>

              <div className="px-6 py-6">
                <p className="text-[13px] leading-[1.8] text-[#bbb]">
                  Send your payment to the address below, then confirm it using
                  the form underneath.
                </p>

                {result.wallets.length > 0 && (
                  <p className="mt-5 text-[11px] tracking-[0.12em] text-[#888] uppercase">
                    Send payment to
                  </p>
                )}

                <div className="mt-3 flex flex-col gap-2.5">
                  {result.wallets.map((w) => (
                    <div
                      key={w.network}
                      className="flex items-center gap-3 border border-[#262626] bg-black p-3.5"
                    >
                      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[#1a1a1a] text-[10px] font-medium tracking-wide text-[#d6aa67]">
                        {w.iconUrl ? (
                          <Image
                            src={w.iconUrl}
                            alt={w.asset}
                            width={36}
                            height={36}
                            className="object-cover"
                          />
                        ) : (
                          w.asset.slice(0, 3)
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] tracking-[0.1em] text-[#777] uppercase">
                          {w.asset} · {w.network}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[12px] text-white">
                          {w.address}
                        </p>
                      </div>
                      <CopyButton text={w.address} />
                    </div>
                  ))}
                  {result.wallets.length === 0 && (
                    <div className="flex items-center gap-3 border border-[#262626] bg-black p-3.5 text-[13px] text-[#999]">
                      <WalletIcon size={16} className="shrink-0 text-[#666]" />
                      No payment networks are configured yet. The team will
                      provide payment instructions directly.
                    </div>
                  )}
                </div>

                <div className="mt-7 border-t border-[#262626] pt-6">
                  <p className="mb-4 text-xs tracking-[0.12em] text-[#bdbdbd] uppercase">
                    03 / Confirm your payment
                  </p>
                  <ProofOfPayment leadId={result.id} />
                </div>
              </div>
            </div>
          ) : (
            <form action={submit}>
              <div className="mt-9 border-t border-[#262626] pt-6">
                <h2 className={sectionTitle}>01 / Your details</h2>
                <div className="grid grid-cols-2 gap-x-3.5 max-sm:grid-cols-1">
                  <Field name="firstName" label="First name" required />
                  <Field name="lastName" label="Last name" required />
                  <Field
                    name="email"
                    label="Email address"
                    type="email"
                    required
                  />
                  <Field
                    name="phone"
                    label="Phone number"
                    type="tel"
                    required
                  />
                  <Field name="country" label="Country / region" required />
                </div>
              </div>

              <div className="mt-8 border-t border-[#262626] pt-6">
                <h2 className={sectionTitle}>
                  02 / How would you like to proceed?
                </h2>
                <div className="grid grid-cols-2 gap-2.5 max-sm:grid-cols-1">
                  <PlanCard
                    checked={type === "INSTALLMENT"}
                    onSelect={() => setType("INSTALLMENT")}
                    title="Vehicle allocation"
                    text={allocationText}
                  />
                  <PlanCard
                    checked={type === "SHAREHOLDER"}
                    onSelect={() => setType("SHAREHOLDER")}
                    title="Shareholder enquiry"
                    text="Ask about participation availability and eligibility. Terms are subject to definitive agreements."
                  />
                </div>
              </div>

              <p className="mt-7 text-[11px] leading-[1.8] text-[#8f8f8f]">
                Submitting requests information only and does not charge you or
                create an investment, ownership or purchase agreement.
              </p>

              {error && (
                <p
                  className="mt-4 border border-[#7a2a25] bg-[#2a1210] p-3 text-xs text-[#ff9a90]"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                className="mt-6 flex min-h-[50px] w-full cursor-pointer items-center justify-between border border-[#777] px-[18px] text-xs tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#f2f2f2] hover:text-[#111] disabled:cursor-wait disabled:opacity-55 disabled:hover:bg-transparent disabled:hover:text-white"
                disabled={loading}
              >
                {loading ? "SENDING REQUEST…" : "REQUEST YOUR ALLOCATION"}
                <ArrowUpRight size={16} />
              </button>
            </form>
          )}
        </section>

        {/* ------------------------------ SUMMARY ----------------------------- */}
        <aside className="self-start bg-[#101010] max-lg:order-first lg:sticky lg:top-24">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#050607]">
            <Image
              className="object-cover object-center"
              src={vehicleImages[selected.slug] ?? DEFAULT_VEHICLE_IMAGE}
              alt={`Tesla ${selected.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="p-6">
            <span className="text-[10px] tracking-[0.18em] text-[#d6aa67] uppercase">
              {selected.edition}
            </span>
            <h2 className="mt-2 mb-4 text-2xl font-normal">{selected.name}</h2>

            <div className={summaryRow}>
              <span>Indicative vehicle price</span>
              <strong className="font-medium text-white">
                {formatUSD(totalPrice)}
              </strong>
            </div>

            <div className={summaryRow}>
              <span>
                {type === "SHAREHOLDER"
                  ? "Participation enquiry"
                  : plan.type === "onetime"
                    ? "Full payment due"
                    : "Initial reservation deposit"}
              </span>
              <strong className="font-medium text-white">
                {type === "SHAREHOLDER"
                  ? "No payment now"
                  : formatUSD(initialDue)}
              </strong>
            </div>

            {type !== "SHAREHOLDER" && plan.type === "installments" && (
              <>
                {plan.installments.map((installment, i) => (
                  <div className={summaryRow} key={i}>
                    <span>
                      Installment {i + 1} · due within {installment.days} days
                    </span>
                    <strong className="font-medium text-white">
                      {formatUSD(installment.amount)}
                    </strong>
                  </div>
                ))}
              </>
            )}

            {type !== "SHAREHOLDER" && plan.type === "deposit" && (
              <div className={summaryRow}>
                <span>Wire payment · due within {plan.wireDays} days</span>
                <strong className="font-medium text-white">
                  {formatUSD(plan.wire)}
                </strong>
              </div>
            )}

            <div className={summaryRow}>
              <span>Payment method</span>
              <strong className="font-medium text-white">
                {type === "SHAREHOLDER"
                  ? "Concierge discussion"
                  : "Crypto · confirmed later"}
              </strong>
            </div>

            <p className="mt-4 text-[11px] leading-[1.8] text-[#777]">
              Prices and allocations are indicative. Availability, deposit
              treatment, payment network and all material terms require written
              confirmation.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PlanCard({
  checked,
  onSelect,
  title,
  text,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  text: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 border border-transparent bg-[#141414] p-4 transition-colors hover:bg-[#1b1b1b] has-checked:border-white has-checked:border-b-[#d6aa67] has-checked:border-l-[#d6aa67] has-checked:bg-black">
      <input
        className="mt-1 accent-[#d6aa67]"
        type="radio"
        name="plan"
        checked={checked}
        onChange={onSelect}
      />
      <span>
        <strong className="block text-[13px] font-normal text-white">
          {title}
        </strong>
        <span className="mt-1.5 block text-[11px] leading-[1.7] text-[#a9a9a9]">
          {text}
        </span>
      </span>
    </label>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="mb-3.5 flex flex-col gap-1.5">
      <label className="text-[11px] text-[#aaa]" htmlFor={name}>
        {label}
      </label>
      <input
        className={inputClass}
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={
          name === "firstName"
            ? "given-name"
            : name === "lastName"
              ? "family-name"
              : name === "email"
                ? "email"
                : name === "phone"
                  ? "tel"
                  : "off"
        }
      />
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 border border-[#333] px-2.5 py-1 text-[10px] tracking-[0.08em] text-[#ddd] uppercase transition-colors hover:bg-[#1f1f1f]"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function ProofOfPayment({ leadId }: { leadId: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function submitProof() {
    if (!file) return;
    setStatus("uploading");
    setError("");
    try {
      const body = new FormData();
      body.append("leadId", leadId);
      body.append("file", file);
      const response = await fetch("/api/checkout/proof", {
        method: "POST",
        body,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Upload failed.");
      setStatus("done");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="mt-4 border-l-2 border-[#4a8a52] bg-[#0f1a10] p-4 text-[13px] text-[#bdd9bf]">
        Payment proof received. Our concierge will verify it shortly.
      </div>
    );
  }

  return (
    <div className="mt-4">
      <label className="mb-2 block text-[11px] tracking-[0.1em] text-[#bdbdbd] uppercase">
        Submit proof of payment
      </label>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,application/pdf"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        className="w-full border border-[#2a2a2a] bg-[#141414] p-2.5 text-xs text-[#ddd] file:mr-3 file:cursor-pointer file:border-0 file:bg-[#262626] file:px-3 file:py-1.5 file:text-xs file:text-white"
      />
      {error && (
        <p className="mt-2 text-xs text-[#ff9a90]" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={submitProof}
        disabled={!file || status === "uploading"}
        className="mt-3 flex min-h-[46px] w-full cursor-pointer items-center justify-center border border-[#777] text-xs tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#f2f2f2] hover:text-[#111] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-white"
      >
        {status === "uploading" ? "Uploading…" : "I've Completed Payment"}
      </button>
    </div>
  );
}
