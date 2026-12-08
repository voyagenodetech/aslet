import { prisma } from "@/lib/prisma";

export type VehicleCard = {
  slug: string;
  name: string;
  edition: string;
  description: string;
  price: number;
  deposit: number;
  image: string;
};

export const fallbackVehicles: VehicleCard[] = [
  {
    slug: "roadster",
    name: "Roadster",
    edition: "FOUNDERS EDITION",
    description:
      "Electric performance, reimagined. Reserve your place in the next chapter of the grand touring car.",
    price: 200000,
    deposit: 75000,
    image: "roadster",
  },
  {
    slug: "roadster-performance",
    name: "Roadster Performance",
    edition: "PERFORMANCE EDITION",
    description:
      "A sharper expression of electric grand touring, with a limited allocation for early members.",
    price: 500000,
    deposit: 250000,
    image: "performance",
  },
  {
    slug: "roadster-founder",
    name: "Roadster Founder",
    edition: "FOUNDERS COLLECTION",
    description:
      "A private, highly limited allocation for collectors who want a stake in the journey.",
    price: 2000000,
    deposit: 1000000,
    image: "founder",
  },
];

export async function getVehicles(): Promise<VehicleCard[]> {
  try {
    const rows = await prisma.vehicle.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    });
    return rows.length ? rows : fallbackVehicles;
  } catch {
    return fallbackVehicles;
  }
}

export function formatUSD(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Add to lib/vehicles.ts
export const DEFAULT_VEHICLE_IMAGE =
  "/roadster/1-tesla-roadster-performance-front-desktop-wide.webp";

export const vehicleImages: Record<string, string> = {
  roadster: "/roadster/1-tesla-roadster-performance-front-desktop-wide.webp",
  "roadster-performance":
    "/roadster/3-tesla-roadster-performance-side-desktop-wide.webp",
  "roadster-founder":
    "/roadster/2-tesla-roadster-performance-rear-desktop-wide.webp",
};

export function absoluteImageUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_SITE_URL}${path}`;
}
