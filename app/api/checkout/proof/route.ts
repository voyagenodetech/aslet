import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sendProofReceivedEmail } from "@/lib/email";
import {
  vehicleImages,
  DEFAULT_VEHICLE_IMAGE,
  absoluteImageUrl,
} from "@/lib/vehicles";

const MAX_SIZE = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
];

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const leadId = formData.get("leadId");
    const file = formData.get("file");

    if (typeof leadId !== "string" || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Missing reservation or file." },
        { status: 400 },
      );
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large (max 8MB)." },
        { status: 400 },
      );
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Upload a PNG, JPG, WEBP, or PDF." },
        { status: 400 },
      );
    }

    const lead = await prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) {
      return NextResponse.json(
        { error: "Reservation not found." },
        { status: 404 },
      );
    }

    const ext = file.name.split(".").pop() || "bin";
    const path = `${leadId}-${Date.now()}.${ext}`;
    const bytes = new Uint8Array(await file.arrayBuffer());

    const { error: uploadError } = await supabaseAdmin.storage
      .from("payment-proofs")
      .upload(path, bytes, { contentType: file.type, upsert: false });

    if (uploadError) {
      console.error("Supabase upload error:", uploadError);
      return NextResponse.json(
        { error: `Upload failed: ${uploadError.message}` },
        { status: 500 },
      );
    }

    const { data } = supabaseAdmin.storage
      .from("payment-proofs")
      .getPublicUrl(path);

    await prisma.lead.update({
      where: { id: leadId },
      data: { proofUrl: data.publicUrl, proofSubmittedAt: new Date() },
    });

    const vehicle = await prisma.vehicle.findUnique({
      where: { slug: lead.vehicleSlug },
    });

    try {
      await sendProofReceivedEmail({
        to: lead.email,
        firstName: lead.firstName,
        lastName: lead.lastName,
        vehicleName: vehicle?.name ?? lead.vehicleSlug,
        vehicleEdition: vehicle?.edition ?? "—",
        price: vehicle?.price ?? 0,
        deposit: lead.deposit,
        purchaseType: lead.purchaseType,
        leadId: lead.id,
        imageUrl: absoluteImageUrl(
          vehicleImages[lead.vehicleSlug] ?? DEFAULT_VEHICLE_IMAGE,
        ),
        proofUrl: data.publicUrl,
      });
    } catch (e) {
      console.error("Failed to send proof-received email:", e);
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Proof upload route error:", e);
    const message = e instanceof Error ? e.message : "Unknown server error.";
    return NextResponse.json(
      { error: `Server error: ${message}` },
      { status: 500 },
    );
  }
}
