"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Shared class tokens: edit once, applies everywhere                        */
/* -------------------------------------------------------------------------- */

// Small uppercase label above headings
const overline =
  "text-[10px] tracking-[0.2em] text-[#d2d2d2] max-md:text-[8px] max-md:leading-[1.6]";

// Default paragraph size/leading
const bodyText = "text-[clamp(1rem,1.05vw,1.1875rem)] leading-[1.75]";

// Paragraph used over images
const copyText = `${bodyText} max-w-150 text-[#c7c7c7]`;

// Base heading (size is set per section)
const heading = "my-[15px] font-normal leading-[1.04] tracking-[-0.045em]";

// Full-bleed section heights
const tallSection = "h-[min(850px,100svh)] overflow-hidden relative";

// Dark gradient laid over photos (left + bottom)
const shade =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.58),transparent_90%),linear-gradient(0deg,rgba(0,0,0,.65),transparent_55%)]";

// Hero buttons
const heroButton =
  "inline-flex h-[45px] min-w-50 items-center justify-center border border-[#454545] bg-[#111] px-[22px] text-xs tracking-[0.02em] text-[#f4f4f4] transition-colors hover:bg-[#252525] max-[1200px]:min-w-[210px] max-md:h-[49px] max-md:w-1/2 max-md:min-w-0 max-md:px-3 max-md:text-[13px]";

// Prev/next arrow buttons in the carousel
const carouselArrow =
  "grid size-[43px] cursor-pointer place-items-center border border-[#666] bg-transparent text-white";

const featureSlides = [
  {
    title: "Hidden Aero",
    image: "/roadster/Roadster-03-Carousel-Slide-1-Desktop.webp",
    description:
      "Designed to be minimalist yet highly technical. Hidden headlights, a full-length taillight and flush-mounted aerodynamics conceal the vehicle's true form. It is grounded by super light wheels with thin spokes that reinforce its structural strength when earthbound.",
  },
  {
    title: "Ano White",
    image: "/roadster/Roadster-03-Carousel-Slide-2-Desktop.webp",
    description:
      "Ano White paint takes inspiration from aerospace techniques that provide UV and cryogenic protection when exposed to the harshness of space, plus electrostatic dissipation and corrosion resistance to protect rockets during pre-launch and recovery.",
  },
  {
    title: "Gold Glazed",
    image: "/roadster/Roadster-03-Carousel-Slide-3-Desktop.webp",
    description:
      "Tinted glass windows are designed to mimic the copper coating that gives spacesuit visors their gold radiance. Subtle titanium accents further embody space-age design while accentuating the vehicle’s most unique features.",
  },
  {
    title: "Supersonic",
    image: "/roadster/Roadster-03-Carousel-Slide-4-Desktop.webp",
    description:
      "Our iconic Ultrawhite interior is accented with gray microsuede detailing. Seats feature microsuede bolsters for added grip. Yoke is designed specifically for steer by wire. A center touchscreen supported by two smaller forward displays provides critical driving info.",
  },
  {
    title: "Mass Control",
    image: "/roadster/Roadster-03-Carousel-Slide-5-Desktop.webp",
    description:
      "First principles engineering, manual controls and a fixed seat position help reduce overall vehicle mass. With lightweight, high-strength materials throughout, including magnesium, titanium and carbon fiber, we are able to achieve even greater reductions. This allows Roadster to respond to driver inputs almost instantly during extra-dimensional driving.",
  },
];

const editions = [
  {
    name: "Performance",
    status: "By Reservation",
    description:
      "Road ready with seating for two. Features active aerodynamics and a multi-mode suction system for performance on and off the track.",
    slug: "roadster",
  },
  {
    name: "Thrust",
    status: "Limited Release",
    description:
      "Race ready with seating for two. Adds cold-gas thrusters to active aero and the multi-mode suction system.",
    slug: "roadster-performance",
  },
  {
    name: "Rocket",
    status: "Invite Only",
    description:
      "Air ready with seating for one. Adds a full flight system to Performance and Thrust.",
    slug: "roadster-founder",
  },
];

{
  /* Put this above the component, next to featureSlides and editions */
}
const augments = [
  {
    name: "Thrust",
    status: "Limited Release",
    description:
      "Race ready with seating for two. Features a multi-mode suction system paired with cold-gas thrusters in the rear of the vehicle that propel Roadster from 0-60 in under 1 second.",
  },
  {
    name: "Rocket",
    status: "Invite Only",
    description:
      "Air ready with seating for one. Features a multi-mode suction system paired with cold-gas thrusters positioned around the perimeter of the vehicle that support forward and upward acceleration as well as lateral rotational movement. So yes, it can fly.¹",
    note: "Note: Not approved for public road use.",
  },
];

export function RoadsterLanding() {
  const [slide, setSlide] = useState(0);
  const changeSlide = (next: number) =>
    setSlide(
      (current) =>
        (current + next + featureSlides.length) % featureSlides.length,
    );

  return (
    <main className="roadster-site-page bg-black font-tesla text-white">
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="relative isolate h-svh min-h-[680px] overflow-hidden bg-[#050608]">
        <div className="absolute top-1/2 left-[7.9%] z-20 flex w-[43%] max-w-190 -translate-y-1/2 flex-col items-start max-md:top-[13%] max-md:left-[6%] max-md:w-[88%] max-md:max-w-none max-md:translate-y-0 max-md:items-center">
          <h1 className="sr-only">Roadster</h1>
          <Image
            className="mt-13 md:mt-0 mb-[54px] block h-auto w-full max-w-150 object-contain max-md:mb-7 max-md:max-w-[530px]"
            src="/roadster/roadster-logo.webp"
            alt="Roadster"
            width={738}
            height={70}
            priority
          />
          <div className="relative z-20 flex justify-start gap-3 max-md:w-full max-md:justify-center max-md:gap-2">
            <Link className={heroButton} href="/checkout">
              RESERVE NOW
            </Link>
            <a className={heroButton} href="#roadster-features">
              GET UPDATES
            </a>
          </div>
        </div>

        <div className="absolute inset-0 z-0 overflow-hidden mt-10 md:mt-0 bg-[#050608] after:absolute after:inset-0 after:z-10 after:bg-[linear-gradient(90deg,rgba(0,0,0,.84)_0%,rgba(0,0,0,.6)_27%,rgba(0,0,0,.18)_48%,transparent_72%)] after:content-[''] max-md:top-[38%] max-md:after:bg-[linear-gradient(180deg,rgba(0,0,0,.6),transparent_40%)]">
          <Image
            className="translate-y-[30%] translate-x-0 scale-[1.8] object-cover object-[45%_center] max-md:translate-y-0 max-md:translate-x-[-35%] max-md:scale-[1.5] max-md:object-center"
            src="/roadster/Roadster-01-Hero-Desktop.webp"
            alt="Tesla Roadster on the road"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <a
          className="absolute bottom-7 left-[7.9%] z-20 flex items-center gap-[11px] text-[9px] tracking-[0.14em] text-[#ddd] max-md:bottom-3 max-md:left-1/2 max-md:-translate-x-1/2"
          href="#roadster-pilot"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>

      {/* ------------------------------ PILOT ----------------------------- */}
      <section
        id="roadster-pilot"
        className="relative grid h-[min(850px,100svh)] min-h-[650px] items-start overflow-hidden bg-black after:absolute after:inset-x-0 after:top-0 after:h-[55%] after:bg-linear-to-b after:from-black/60 after:to-transparent max-md:h-[85svh] max-md:min-h-[620px]"
      >
        {/* Desktop: image fills the section. Mobile: image sits in the bottom 48% only */}
        <div className="absolute inset-0 max-md:top-auto max-md:h-[48%]">
          <Image
            className="object-cover object-[center_bottom] max-md:object-[60%_center]"
            src="/roadster/Roadster-02-Pilot-Desktop.webp"
            alt="A close look at the Roadster"
            fill
            sizes="100vw"
          />
        </div>

        <div className="relative z-10 max-w-210 px-[8%] pt-[clamp(64px,8vh,110px)] max-md:px-[6%] max-md:pt-14">
          <h2
            className={`${heading} inline-block border-b border-white/60 pb-3 text-[clamp(32px,3.4vw,66px)]`}
          >
            A True Pilot’s Car
          </h2>
          <p className={`${copyText} mt-2 max-w-200`}>
            Roadster can perform at levels unlike any other production car. It
            goes beyond Plaid to unlock an entirely new dimension of driving. It
            challenges the limits of design, engineering and physics to deliver
            an expertly crafted extra-terrestrial vehicle.
          </p>
        </div>
      </section>

      {/* ---------------------------- CAROUSEL ---------------------------- */}
      <section
        id="roadster-features"
        aria-label="Roadster design features"
        className="grid min-h-[680px] grid-cols-[1.15fr_0.85fr] bg-[#111] max-md:grid-cols-1 mt-30"
      >
        <div className="relative min-h-[680px] overflow-hidden max-md:h-[56svh] max-md:max-h-[520px] max-md:min-h-[360px]">
          <Image
            className="object-cover object-center"
            src={featureSlides[slide].image}
            alt={featureSlides[slide].title}
            fill
            sizes="(max-width: 760px) 100vw, 60vw"
          />
        </div>

        <div className="relative flex min-h-[580px] flex-col justify-center px-[12%] py-[10%] max-md:min-h-[420px] max-md:px-[7%] max-md:py-[50px]">
          {/* <p className={overline}>ROADSTER / DESIGN</p> */}
          <h2
            className={`${heading} inline-block border-b border-white/60 pb-3 text-[clamp(32px,3.4vw,66px)]`}
          >
            {featureSlides[slide].title}
          </h2>
          <p className={`${copyText} min-h-30 max-md:min-h-0`}>
            {featureSlides[slide].description}
          </p>

          <div className="mt-[34px] flex items-center gap-3">
            <button
              className={carouselArrow}
              onClick={() => changeSlide(-1)}
              aria-label="Previous feature"
            >
              <ArrowLeft size={20} />
            </button>

            <div
              className="flex h-[43px] items-center gap-3 px-[13px]"
              role="tablist"
              aria-label="Choose a Roadster feature"
            >
              {featureSlides.map((feature, index) => (
                <button
                  key={feature.title}
                  role="tab"
                  aria-label={feature.title}
                  aria-selected={index === slide}
                  className="size-[9px] cursor-pointer rounded-full bg-[#777] p-0 aria-selected:bg-white"
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>

            <button
              className={carouselArrow}
              onClick={() => changeSlide(1)}
              aria-label="Next feature"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <span className="mt-[25px] flex items-center gap-3 text-[10px] tracking-[0.1em] text-[#aaa]">
            0{slide + 1} <i className="h-px w-[35px] bg-[#777]" /> 0
            {featureSlides.length}
          </span>
        </div>
      </section>

      {/* ------------------------------ WORLD ----------------------------- */}
      <section className="relative flex flex-col overflow-hidden bg-black">
        {/* Image block on top, fading into black. Text sits below it. */}
        <div className="relative h-[300px] shrink-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:h-[clamp(780px,1200vh,1020px)]">
          <Image
            className="scale-110 object-contain md:scale-130 md:object-cover md:object-[center_75%]"
            src="/roadster/Roadster-04-World-Desktop.webp"
            alt="Roadster out of this world"
            fill
            sizes="100vw"
          />
        </div>

        <div className="relative z-10 px-[6%] pt-2 pb-12 md:px-[17%] md:pt-0 md:pb-24">
          <h2
            className={`${heading} inline-block border-b border-white/60 pb-3 text-[clamp(32px,3.4vw,66px)]`}
          >
            Out of This World
          </h2>
          <p className={`${copyText} mt-2 max-w-[1300px]`}>
            We already put Roadster in a rocket. Now we put a rocket in
            Roadster. We created a vehicle capable of next-level performance.
            Additional SpaceX components can transform that road performance
            into a truly revolutionary experience.
          </p>
        </div>
      </section>

      {/* ----------------------------- PHYSICS ---------------------------- */}
      {/* Section 1: Beyond the Limits of Physics */}
      <section className="relative flex flex-col overflow-hidden bg-black">
        <div className="relative z-10 px-[6%] pt-14 pb-2 md:px-[17%] md:pt-24 md:pb-0">
          <h2
            className={`${heading} inline-block border-b border-white/60 pb-3 text-[clamp(32px,3.4vw,66px)]`}
          >
            Beyond the Limits of Physics
          </h2>
          <p className={`${copyText} mt-2 max-w-[1300px]`}>
            Our multi-mode fan and ground sealing system acts as a downforce
            generator, pulling air out from beneath the vehicle. This provides
            enough suction to hold the vehicle upside down, even when
            stationary. Powered fans and active wings maximize traction and
            cornering speeds in all conditions, achieving massive downforce at
            zero speed. A next-gen steer-by-wire system offers incredible
            feedback in various road conditions. Activate Track Mode to lower
            the car and transform the suspension. High downforce or low drag
            modes can then be used as needed on the track.
          </p>
        </div>

        {/* Image block below the text, fading in from black at the top */}
        <div className="relative h-[340px] shrink-0 [mask-image:linear-gradient(to_top,black_65%,transparent)] md:h-[clamp(480px,1200vh,2060px)]">
          <Image
            className="scale-100 object-cover object-center md:scale-100"
            src="/roadster/Roadster-06-Gravity-Desktop.webp"
            alt="Roadster performance augmentation"
            fill
            sizes="100vw"
          />
        </div>
      </section>

      {/* Section 2: Gravity Defying */}
      <section className="relative flex flex-col overflow-hidden bg-black">
        <div className="relative z-10 px-[6%] pt-14 pb-2 md:px-[17%] md:pt-24 md:pb-0">
          <h2
            className={`${heading} inline-block border-b border-white/60 pb-3 text-[clamp(32px,3.4vw,66px)]`}
          >
            Gravity Defying
          </h2>
          <p className={`${copyText} mt-2 max-w-[1300px]`}>
            Advanced cold-gas thrusters use all-electric actuators to offer
            precise thrust, completing micro adjustments within a fraction of a
            second. This helps stabilize the vehicle in flight.
          </p>
          <small className="mt-3.5 block text-xs text-[#aaa]">
            ¹ Available with Rocket trim only, which is not available in all
            regions.
          </small>
        </div>

        <div className="relative h-[340px] shrink-0 [mask-image:linear-gradient(to_top,black_65%,transparent)] md:h-[clamp(480px,1200vh,1360px)]">
          <Image
            className="scale-100 object-cover object-[center_70%] md:scale-100"
            src="/roadster/Roadster-07-Augments-Desktop.webp"
            alt="Roadster gravity defying design"
            fill
            sizes="100vw"
          />
        </div>
      </section>

      {/* --------------------------- PERFORMANCE -------------------------- */}
      <section
        id="roadster-performance"
        className="bg-black px-[6%] pt-14 pb-20 text-center md:pt-16 md:pb-28"
      >
        {/* Heading + base edition */}
        <h2 className="text-[clamp(40px,4.4vw,72px)] leading-none font-normal tracking-[-0.03em]">
          Performance
        </h2>
        <p className="mt-3 text-base text-white">By Reservation</p>
        <p
          className={`${bodyText} mx-auto mt-8 max-w-[920px] leading-[2] text-[#c7c7c7]`}
        >
          Road ready with seating for two. Features active aerodynamics and a
          multi-mode suction system that maximizes downforce for next-level
          performance on and off the track.
        </p>

        {/* Augments */}
        <p className="mt-16 text-base text-white md:mt-20">Augments</p>

        <div className="mx-auto mt-10 grid max-w-[1260px] grid-cols-2 gap-[22px] max-md:grid-cols-1">
          {augments.map((augment) => (
            <article
              key={augment.name}
              className="flex min-h-[505px] flex-col items-center bg-linear-to-br from-[#141414] to-[#0d0d0d] px-[8%] pt-12 pb-14 max-md:min-h-0"
            >
              <h3 className="text-[clamp(32px,3vw,48px)] leading-none font-normal">
                {augment.name}
              </h3>
              <p className="mt-4 text-base text-[#d6aa67]">{augment.status}</p>
              <p className={`${bodyText} mt-8 leading-[2.1] text-[#c7c7c7]`}>
                {augment.description}
              </p>
              {augment.note && (
                <p className="mt-10 text-xs text-white">{augment.note}</p>
              )}
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-[850px] text-xs leading-relaxed text-[#777]">
          The features and specifications indicated on this page are reflective
          of the Thrust augment only and are available as an optional upgrade.
        </p>
      </section>

      {/* ----------------------------- VIDEO ------------------------------ */}
      <section className="bg-black px-[6%] py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px]">
          <Image
            className="mx-auto mb-10 h-auto w-[min(400px,70%)] md:mb-16"
            src="/roadster/roadster-logo.webp"
            alt="Roadster"
            width={738}
            height={70}
          />

          <video
            className="aspect-video w-full bg-black"
            controls
            playsInline
            preload="metadata"
            poster="/roadster/Roadster-08-End-Desktop.webp"
          >
            <source src="/roadster/Roadster-Livestream.webm" type="video/mp4" />
          </video>

          <h2
            className={`${heading} mt-8 inline-block border-b border-white/60 pb-3 text-[clamp(32px,3.4vw,66px)]`}
          >
            See For Yourself
          </h2>
          <p className={`${bodyText} mt-2 text-[#c7c7c7]`}>
            Feat of strength: complete.
          </p>
        </div>
      </section>

      {/* ----------------------------- ENDING ----------------------------- */}
      <section className="bg-black mt-20">
        <div className="relative h-[min(820px,200svh)] min-h-[520px] overflow-hidden max-md:h-[70svh] max-md:min-h-[480px]">
          <Image
            className="object-cover object-center"
            src="/roadster/Roadster-08-End-Desktop.webp"
            alt="Tesla Roadster"
            fill
            sizes="100vw"
          />

          {/* Soft fade into the black strip below */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-linear-to-t from-black/70 to-transparent" />

          {/* Logo, top center */}
          <Image
            className="absolute top-45 left-1/2 z-10 h-auto w-[min(680px,90%)] -translate-x-1/2 max-md:top-5 max-md:w-[62%]"
            src="/roadster/roadster-logo.webp"
            alt="Roadster"
            width={738}
            height={70}
          />
        </div>

        {/* Button strip under the image */}
        <div className="flex justify-center pb-10">
          <Link
            className="inline-flex h-[60px] min-w-60 items-center justify-center border border-t-0 border-[#2a2a2a] bg-[#111] px-20 text-xl tracking-[0.1em] text-white transition-colors hover:bg-[#252525]"
            href="/checkout"
          >
            RESERVE NOW
          </Link>
        </div>
      </section>
    </main>
  );
}
