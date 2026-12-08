"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function VisitTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    const query = searchParams.toString();
    void fetch("/api/visit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ path: pathname, query }),
      keepalive: true,
    }).catch(() => undefined);
  }, [pathname, searchParams]);
  return null;
}
