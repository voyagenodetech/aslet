import Image from "next/image";
import Link from "next/link";

// Edit or add cards here
const products = [
  {
    title: "Reserve a Roadster",
    text: "Browse our editions",
    cta: "Reserve",
    href: "/checkout",
    image: "/roadster/1-tesla-roadster-performance-front-desktop-wide.webp",
  },
  {
    title: "Explore Performance",
    text: "See what each augment adds",
    cta: "View editions",
    href: "/#roadster-performance",
    image: "/roadster/3-tesla-roadster-performance-side-desktop-wide.webp",
  },
];

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        My Products
      </h1>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:max-w-[920px]">
        {products.map((p) => (
          <article
            key={p.title}
            className="overflow-hidden rounded-[4px] border border-[#e2e3e3] bg-white"
          >
            <div className="relative aspect-[3/1] bg-[#050607]">
              <Image
                className="object-cover"
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 640px) 100vw, 45vw"
              />
            </div>
            <div className="p-6">
              <h2 className="text-base font-medium">{p.title}</h2>
              <p className="mt-1 text-base">{p.text}</p>
              <Link
                href={p.href}
                className="mt-6 inline-block border-b border-[#171a20] pb-px text-base text-[#5c5e62] hover:text-[#171a20]"
              >
                {p.cta}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
