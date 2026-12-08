import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout-form";
import { getVehicles } from "@/lib/vehicles";

export const dynamic = "force-dynamic";
export default async function CheckoutDetailsPage() {
  const vehicles = await getVehicles();
  return (
    <main className="checkout-page">
      <Suspense fallback={<p>Loading reservation…</p>}>
        <CheckoutForm vehicles={vehicles} />
      </Suspense>
    </main>
  );
}
