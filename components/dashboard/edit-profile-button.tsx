"use client";

import { useClerk } from "@clerk/nextjs";

export function EditProfileButton({ label = "Edit" }: { label?: string }) {
  const { openUserProfile } = useClerk();
  return (
    <button
      onClick={() => openUserProfile()}
      className="cursor-pointer border-b border-[#171a20] pb-px text-base font-medium"
    >
      {label}
    </button>
  );
}
