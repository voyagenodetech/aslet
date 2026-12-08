"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { clerkClient } from "@clerk/nextjs/server";

async function ensureAdmin() {
  const user = await currentUser();
  if (!user || user.publicMetadata.role !== "admin") throw new Error("Forbidden");
}

export async function saveWallet(formData: FormData) {
  await ensureAdmin();
  const network = text(formData, "network", 50).toUpperCase();
  const asset = text(formData, "asset", 20).toUpperCase();
  const address = text(formData, "address", 200);
  if (!/^[A-Z0-9 _.-]+$/.test(network) || !/^[A-Z0-9]+$/.test(asset) || address.length < 10) throw new Error("Enter a valid network, asset and wallet address.");
  await prisma.wallet.upsert({ where: { network }, update: { asset, address }, create: { network, asset, address } });
  revalidatePath("/admin"); revalidatePath("/checkout");
}

export async function deleteWallet(formData: FormData) {
  await ensureAdmin();
  await prisma.wallet.delete({ where: { id: text(formData, "id", 80) } });
  revalidatePath("/admin"); revalidatePath("/checkout");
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
  if (!name || !edition || !description || price < 1 || deposit < 1 || deposit > price) throw new Error("Enter valid vehicle details and a deposit below the price.");
  await prisma.vehicle.update({ where: { slug }, data: { name, edition, description, price, deposit, active } });
  revalidatePath("/"); revalidatePath("/checkout"); revalidatePath("/admin");
}

export async function updateLeadStatus(formData: FormData) {
  await ensureAdmin();
  const status = text(formData, "status", 20);
  if (!["PENDING", "CONTACTED", "VERIFIED", "CLOSED"].includes(status)) throw new Error("Invalid lead status.");
  await prisma.lead.update({ where: { id: text(formData, "id", 80) }, data: { status: status as "PENDING" | "CONTACTED" | "VERIFIED" | "CLOSED" } });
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

function text(data: FormData, key: string, max: number) { return String(data.get(key) ?? "").trim().slice(0, max); }
function integer(data: FormData, key: string) { const value = Number(data.get(key)); return Number.isSafeInteger(value) ? value : 0; }

