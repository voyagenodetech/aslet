"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import { Home, LogOut, User } from "lucide-react";

// Add new dashboard pages here
const items = [
  { href: "/dashboard", label: "My Products", icon: Home },
  { href: "/dashboard/settings", label: "Account Settings", icon: User },
];

const row =
  "flex items-center gap-4 whitespace-nowrap text-[17px] font-medium text-[#5c5e62] transition-colors hover:text-[#171a20]";
const iconBox = "grid size-11 place-items-center rounded-full";

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto md:flex-col md:gap-5 md:overflow-visible">
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`${row} ${active ? "font-bold text-[#171a20]" : ""}`}
          >
            <span className={`${iconBox} ${active ? "bg-[#f4f4f4]" : ""}`}>
              <Icon size={20} />
            </span>
            {label}
          </Link>
        );
      })}

      <SignOutButton>
        <button className={`${row} cursor-pointer`}>
          <span className={iconBox}>
            <LogOut size={20} />
          </span>
          Sign Out
        </button>
      </SignOutButton>
    </nav>
  );
}
