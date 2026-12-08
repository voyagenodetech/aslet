import { Suspense } from "react";
import { RoadsterConfigurator } from "@/components/roadster-home";

export const dynamic = "force-dynamic";
export default function CheckoutPage() {
  return (
    <Suspense fallback={<main className="roadster-checkout-page" />}>
      <RoadsterConfigurator />
    </Suspense>
  );
}
