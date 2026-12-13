"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/roadster/1-tesla-roadster-performance-front-desktop-wide.webp",
    alt: "Tesla Roadster performance front",
  },
  {
    image: "/roadster/2-tesla-roadster-performance-rear-desktop-wide.webp",
    alt: "Tesla Roadster performance rear",
  },
  {
    image: "/roadster/3-tesla-roadster-performance-side-desktop-wide.webp",
    alt: "Tesla Roadster performance side profile",
  },
  {
    image: "/roadster/4-tesla-roadster-performance-interior-desktop.webp",
    alt: "Tesla Roadster performance interior",
  },
];

// Each edition's payment plan has its own shape, handled by the pricing
// block further down based on `type`.
type PaymentPlan =
  | {
      type: "deposit";
      dueToday: string;
      wireLabel: string;
      wire: string;
    }
  | {
      type: "installments";
      deposit: string;
      installments: { label: string; amount: string }[];
    }
  | {
      type: "onetime";
      amount: string;
    };

const editions: {
  name: string;
  status: string;
  statusClass: string;
  nameClass: string;
  description: string;
  slug: string;
  paymentPlan: PaymentPlan;
}[] = [
  {
    name: "Performance",
    status: "Reserve",
    statusClass: "text-white",
    nameClass: "text-white",
    description:
      "Road ready with seating for two. Includes active aero and a multi-mode suction system.",
    slug: "roadster",
    paymentPlan: {
      type: "deposit",
      dueToday: "$15,000",
      wireLabel: "Wire payment due within 14 days",
      wire: "$35,000",
    },
  },
  {
    name: "Thrust",
    status: "Limited",
    statusClass: "text-[#d6aa67]",
    nameClass: "text-white",
    description:
      "Race ready with seating for two. Includes Performance active aero and a multi-mode suction system, plus acceleration thrusters.",
    slug: "roadster-performance",
    paymentPlan: {
      type: "installments",
      // Same initial deposit as Performance
      deposit: "$50,000",
      // The remaining $100,000 split into two installments within 1 month.
      // Adjust amounts/labels if you want an uneven split.
      installments: [
        { label: "First installment · due within 15 days", amount: "$50,000" },
        { label: "Second installment · due within 30 days", amount: "$50,000" },
      ],
    },
  },
  {
    name: "Rocket",
    status: "Invite Only",
    statusClass: "text-white",
    nameClass: "text-[#bdbdbd]",
    description:
      "Air ready with seating for one. Includes Performance and Thrust, plus a full flight system.",
    slug: "roadster-founder",
    paymentPlan: {
      type: "onetime",
      amount: "$150,000",
    },
  },
];

// Square button used for the gallery arrows and the dots pill
const controlBox =
  "flex h-[42px] items-center justify-center rounded-[3px] bg-[#1c1c1c]/90 text-white max-md:h-9";

export function RoadsterConfigurator() {
  const params = useSearchParams();
  const [slide, setSlide] = useState(3);
  const [edition, setEdition] = useState(() =>
    Math.max(
      0,
      editions.findIndex((item) => item.slug === params.get("vehicle")),
    ),
  );
  const move = (direction: number) =>
    setSlide(
      (current) => (current + direction + slides.length) % slides.length,
    );

  const plan = editions[edition].paymentPlan;

  return (
    // keep `roadster-checkout-page`: the header/footer CSS in globals.css targets it
    <main className="roadster-checkout-page min-h-svh bg-black font-tesla text-[#f4f4f4]">
      <section
        aria-label="Roadster editions"
        className="flex flex-col md:grid md:h-svh md:grid-cols-[minmax(0,1fr)_clamp(400px,28vw,560px)]"
      >
        {/* ------------------------------ GALLERY ------------------------------ */}
        <div className="relative h-[56svh] overflow-hidden bg-[#050607] md:h-full">
          <Image
            className="object-cover object-center"
            src={slides[slide].image}
            alt={slides[slide].alt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 72vw"
          />

          <div
            className="absolute bottom-[30px] left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 max-md:bottom-3.5 max-md:gap-2"
            aria-label="Roadster gallery controls"
          >
            <button
              className={`${controlBox} w-[42px] cursor-pointer transition-colors hover:bg-[#333] max-md:w-9`}
              onClick={() => move(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            <div
              className={`${controlBox} gap-3 px-4 max-md:gap-2.5 max-md:px-3`}
              role="tablist"
              aria-label="Choose Roadster image"
            >
              {slides.map((item, index) => (
                <button
                  key={item.alt}
                  className="size-3 cursor-pointer rounded-full bg-[#555] p-0 aria-selected:bg-white max-md:size-2.5"
                  onClick={() => setSlide(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-selected={index === slide}
                  role="tab"
                />
              ))}
            </div>

            <button
              className={`${controlBox} w-[42px] cursor-pointer transition-colors hover:bg-[#333] max-md:w-9`}
              onClick={() => move(1)}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* ------------------------------- PANEL ------------------------------- */}
        <div className="min-w-0 bg-black px-[clamp(24px,2.7vw,52px)] pt-20 pb-12 max-md:px-[6%] max-md:pt-10 md:overflow-y-auto">
          <h1 className="sr-only">Roadster</h1>
          <Image
            className="mb-12 h-auto w-full max-md:mb-8 max-md:max-w-[340px]"
            src="/roadster/roadster-logo.webp"
            alt=""
            width={738}
            height={70}
            priority
          />

          <div className="flex flex-col gap-[9px]">
            {editions.map((item, index) => {
              const selected = edition === index;
              return (
                <Fragment key={item.slug}>
                  {index === 1 && (
                    <p className="mt-[22px] mb-1 text-[13px] text-white">
                      Augments
                    </p>
                  )}
                  <button
                    onClick={() => setEdition(index)}
                    aria-pressed={selected}
                    className={`flex min-h-[132px] w-full cursor-pointer flex-col justify-center gap-[18px] border px-[26px] py-7 text-left transition-colors ${
                      selected
                        ? "border-white border-b-[#d6aa67] border-l-[#d6aa67] bg-black"
                        : "border-transparent bg-[#141414] hover:bg-[#1b1b1b]"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className={`text-xl ${item.nameClass}`}>
                        {item.name}
                      </span>
                      <span className={`text-[13px] ${item.statusClass}`}>
                        {item.status}
                      </span>
                    </span>
                    <span className="text-xs leading-[1.7] text-[#dcdcdc]">
                      {item.description}
                    </span>
                  </button>
                </Fragment>
              );
            })}
          </div>

          {/* Pricing */}
          <div className="mt-9 px-4">
            {plan.type === "deposit" && (
              <>
                <div className="flex items-baseline justify-between text-xl">
                  <span>Due Today</span>
                  <span>{plan.dueToday}</span>
                </div>
                <p className="mt-2 text-[11px]">Refundable</p>

                <div className="mt-6 flex items-baseline justify-between">
                  <span className="text-sm">{plan.wireLabel}</span>
                  <span className="text-[13px]">{plan.wire}</span>
                </div>
                <p className="mt-2 text-[11px]">Refundable</p>
              </>
            )}

            {plan.type === "installments" && (
              <>
                <div className="flex items-baseline justify-between text-xl">
                  <span>Due Today</span>
                  <span>{plan.deposit}</span>
                </div>
                <p className="mt-2 text-[11px]">Refundable</p>

                {plan.installments.map((installment) => (
                  <div key={installment.label} className="mt-6">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm">{installment.label}</span>
                      <span className="text-[13px]">{installment.amount}</span>
                    </div>
                  </div>
                ))}
              </>
            )}

            {plan.type === "onetime" && (
              <div className="flex items-baseline justify-between text-xl">
                <span>Full Payment</span>
                <span>{plan.amount}</span>
              </div>
            )}

            <p className="mt-7 text-[11px] leading-[1.8] text-[#dcdcdc]">
              Reservations are not final until payment is received, and are
              subject to cancellation if payment is not completed within the
              required days.
            </p>
            <p className="mt-5 text-[11px] leading-[1.9] text-[#dcdcdc]">
              By reserving, I agree to the{" "}
              <Link className="underline" href="/legal/reservation-agreement">
                Roadster Reservation Agreement
              </Link>
              ,{" "}
              <Link className="underline" href="/legal/terms">
                Terms of Use
              </Link>
              , and{" "}
              <Link className="underline" href="/legal/privacy">
                Privacy Notice
              </Link>
              .
            </p>
          </div>

          <Link
            className="mt-6 flex min-h-[50px] items-center justify-between border border-[#777] px-[18px] text-xs tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#f2f2f2] hover:text-[#111]"
            href={`/checkout/details?vehicle=${editions[edition].slug}`}
          >
            Reserve {editions[edition].name}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
