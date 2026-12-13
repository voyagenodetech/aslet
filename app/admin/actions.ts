"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { clerkClient } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

async function ensureAdmin() {
  const user = await currentUser();
  if (!user || user.publicMetadata.role !== "admin")
    throw new Error("Forbidden");
}

export async function saveWallet(formData: FormData) {
  await ensureAdmin();
  const network = text(formData, "network", 50).toUpperCase();
  const asset = text(formData, "asset", 20).toUpperCase();
  const address = text(formData, "address", 200);
  if (
    !/^[A-Z0-9 _.-]+$/.test(network) ||
    !/^[A-Z0-9]+$/.test(asset) ||
    address.length < 10
  )
    throw new Error("Enter a valid network, asset and wallet address.");

  let iconUrl: string | undefined;
  const icon = formData.get("icon");

  if (icon instanceof File && icon.size > 0) {
    if (icon.size > 2 * 1024 * 1024) {
      throw new Error("Icon image must be under 2MB.");
    }
    if (
      !["image/png", "image/jpeg", "image/webp", "image/svg+xml"].includes(
        icon.type,
      )
    ) {
      throw new Error("Icon must be a PNG, JPG, WEBP, or SVG.");
    }

    const ext = icon.name.split(".").pop() || "png";
    const path = `${network.toLowerCase()}-${Date.now()}.${ext}`;
    const bytes = new Uint8Array(await icon.arrayBuffer());

    const { error: uploadError } = await supabaseAdmin.storage
      .from("wallet-icons")
      .upload(path, bytes, { contentType: icon.type, upsert: false });

    if (uploadError)
      throw new Error(`Icon upload failed: ${uploadError.message}`);

    const { data } = supabaseAdmin.storage
      .from("wallet-icons")
      .getPublicUrl(path);
    iconUrl = data.publicUrl;
  }

  await prisma.wallet.upsert({
    where: { network },
    update: { asset, address, ...(iconUrl && { iconUrl }) },
    create: { network, asset, address, iconUrl },
  });
  revalidatePath("/admin/wallets");
  revalidatePath("/checkout");
}

export async function deleteWallet(formData: FormData) {
  await ensureAdmin();
  await prisma.wallet.delete({ where: { id: text(formData, "id", 80) } });
  revalidatePath("/admin");
  revalidatePath("/checkout");
}

export async function saveVehicle(formData: FormData) {
  await ensureAdmin();
  const slug = text(formData, "slug", 80);
  const name = text(formData, "name", 100);
  const edition = text(formData, "edition", 120);
  const description = text(formData, "description", 500);
  const price = integer(formData, "price");
  const deposit = integer(formData, "deposit");
  const active = formData.get("active") === "on";
  if (
    !name ||
    !edition ||
    !description ||
    price < 1 ||
    deposit < 1 ||
    deposit > price
  )
    throw new Error(
      "Enter valid vehicle details and a deposit below the price.",
    );
  await prisma.vehicle.update({
    where: { slug },
    data: { name, edition, description, price, deposit, active },
  });
  revalidatePath("/");
  revalidatePath("/checkout");
  revalidatePath("/admin");
}

export async function updateLeadStatus(formData: FormData) {
  await ensureAdmin();
  const status = text(formData, "status", 20);
  if (!["PENDING", "CONTACTED", "VERIFIED", "CLOSED"].includes(status))
    throw new Error("Invalid lead status.");
  await prisma.lead.update({
    where: { id: text(formData, "id", 80) },
    data: { status: status as "PENDING" | "CONTACTED" | "VERIFIED" | "CLOSED" },
  });
  revalidatePath("/admin");
}

export async function setUserRole(formData: FormData) {
  await ensureAdmin();
  const userId = text(formData, "userId", 80);
  const role = text(formData, "role", 20);
  if (!["user", "admin"].includes(role)) throw new Error("Invalid role.");
  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { role },
  });
  revalidatePath("/admin/users");
}

function text(data: FormData, key: string, max: number) {
  return String(data.get(key) ?? "")
    .trim()
    .slice(0, max);
}
function integer(data: FormData, key: string) {
  const value = Number(data.get(key));
  return Number.isSafeInteger(value) ? value : 0;
}
