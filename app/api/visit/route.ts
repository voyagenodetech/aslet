import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({ path: z.string().startsWith("/").max(300), query: z.string().max(1000).optional() });
export async function POST(request: NextRequest) {
  let body: unknown;
  try { body = await request.json(); } catch { return new NextResponse(null, { status: 204 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return new NextResponse(null, { status: 204 });
  try {
    const params = new URLSearchParams(parsed.data.query ?? "");
    const referer = request.headers.get("referer");
    await prisma.visit.create({ data: {
      path: parsed.data.path, referrer: referer ? new URL(referer).host : null,
      source: cut(params.get("utm_source")), medium: cut(params.get("utm_medium")), campaign: cut(params.get("utm_campaign")),
      countryCode: request.headers.get("x-vercel-ip-country"), userAgent: request.headers.get("user-agent")?.slice(0,300),
    } });
  } catch { /* Analytics must never block a page view. */ }
  return new NextResponse(null, { status: 204 });
}
function cut(value: string | null) { return value?.trim().slice(0,120) || null; }
