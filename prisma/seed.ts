import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const vehicles = [
    { slug: "roadster", name: "Roadster", edition: "FOUNDERS EDITION", description: "Electric performance, reimagined. Reserve your place in the next chapter of the grand touring car.", price: 200000, deposit: 75000, image: "roadster", sortOrder: 1 },
    { slug: "roadster-performance", name: "Roadster Performance", edition: "PERFORMANCE EDITION", description: "A sharper expression of electric grand touring, with a limited allocation for early members.", price: 500000, deposit: 250000, image: "performance", sortOrder: 2 },
    { slug: "roadster-founder", name: "Roadster Founder", edition: "FOUNDERS COLLECTION", description: "A private, highly limited allocation for collectors who want a stake in the journey.", price: 2000000, deposit: 1000000, image: "founder", sortOrder: 3 },
  ];
  for (const vehicle of vehicles) await prisma.vehicle.upsert({ where: { slug: vehicle.slug }, update: vehicle, create: vehicle });
  await prisma.siteSetting.upsert({ where: { key: "brandName" }, update: { value: "TESLA" }, create: { key: "brandName", value: "TESLA" } });
}

main().finally(() => prisma.$disconnect());
