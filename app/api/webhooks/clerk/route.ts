import { Webhook } from "svix";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { sendWelcomeEmail } from "@/lib/email";
import { z } from "zod";

const webhookEventSchema = z.object({
  type: z.string(),
  data: z.record(z.string(), z.unknown()),
});

export async function POST(req: NextRequest) {
  const secret = process.env.CLERK_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "Webhook secret not set." },
      { status: 500 },
    );
  }

  const headerPayload = await headers();
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json(
      { error: "Missing svix headers." },
      { status: 400 },
    );
  }

  const body = await req.text();
  const wh = new Webhook(secret);

  let event: z.infer<typeof webhookEventSchema>;
  try {
    const verified = wh.verify(body, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    });
    event = webhookEventSchema.parse(verified);
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 },
    );
  }

  if (event.type === "user.created") {
    const data = event.data as {
      email_addresses: { email_address: string }[];
      first_name: string | null;
    };
    const email = data.email_addresses[0]?.email_address;
    if (email) {
      try {
        await sendWelcomeEmail(email, data.first_name ?? "there");
      } catch (e) {
        console.error("Failed to send welcome email:", e);
        // Don't fail the webhook response over an email error — Clerk will retry otherwise
      }
    }
  }

  return NextResponse.json({ ok: true });
}
