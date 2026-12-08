"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import { BarChart3, Car, Gauge, LogOut, Users, Wallet } from "lucide-react";

const items = [
  { href: "/admin", label: "Overview", icon: Gauge, exact: true },
  { href: "/admin/users", label: "Registered Users", icon: Users },
  { href: "/admin/leads", label: "Reservation Enquiries", icon: Car },
  { href: "/admin/vehicles", label: "Vehicle Editions", icon: Car },
  { href: "/admin/wallets", label: "Payment Networks", icon: Wallet },
  { href: "/admin/visits", label: "Visitor Activity", icon: BarChart3 },
];

const row =
  "flex items-center gap-4 whitespace-nowrap text-[17px] font-medium text-[#5c5e62] transition-colors hover:text-[#171a20]";
const iconBox = "grid size-11 place-items-center rounded-full";

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto md:flex-col md:gap-5 md:overflow-visible">
      {items.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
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

      <Link href="/dashboard" className={row}>
        <span className={iconBox}>
          <Gauge size={20} />
        </span>
        Back to Dashboard
      </Link>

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
