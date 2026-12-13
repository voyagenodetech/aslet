import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { fallbackVehicles } from "@/lib/vehicles";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(40),
  country: z.string().trim().min(2).max(80),
  vehicleSlug: z.string().trim().max(80),
  purchaseType: z.enum(["SHAREHOLDER", "INSTALLMENT"]),
  utmSource: z.string().max(120).nullable().optional(),
  utmMedium: z.string().max(120).nullable().optional(),
  utmCampaign: z.string().max(120).nullable().optional(),
});

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please check the form fields." },
      { status: 400 },
    );
  }
  const parsed = schema.safeParse(payload);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Please provide valid contact details and choose an edition." },
      { status: 400 },
    );
  const data = parsed.data;
  try {
    const vehicle =
      (await prisma.vehicle
        .findUnique({ where: { slug: data.vehicleSlug } })
        .catch(() => null)) ??
      fallbackVehicles.find((v) => v.slug === data.vehicleSlug);
    if (!vehicle)
      return NextResponse.json(
        { error: "That vehicle is not available." },
        { status: 404 },
      );
    const referrer = request.headers.get("referer");
    const referrerHost = referrer ? new URL(referrer).host : null;
    const lead = await prisma.lead.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        vehicleSlug: vehicle.slug,
        purchaseType: data.purchaseType,
        deposit: data.purchaseType === "INSTALLMENT" ? vehicle.deposit : 0,
        referrer: referrerHost,
        source: safe(data.utmSource),
        medium: safe(data.utmMedium),
        campaign: safe(data.utmCampaign),
        countryCode: request.headers.get("x-vercel-ip-country"),
        userAgent: request.headers.get("user-agent")?.slice(0, 300),
      },
    });
    const wallets = await prisma.wallet
      .findMany({
        orderBy: { network: "asc" },
        select: { network: true, address: true, asset: true, iconUrl: true },
      })
      .catch(() => []);
    return NextResponse.json({ id: lead.id, wallets }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error:
          "Reservation requests are temporarily unavailable. Please try again later.",
      },
      { status: 503 },
    );
  }
}

function safe(value: string | null | undefined) {
  return value?.trim().slice(0, 120) || null;
}
