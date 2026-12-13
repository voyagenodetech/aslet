export type PaymentPlan =
  | { type: "deposit"; dueToday: number; wire: number; wireDays: number }
  | {
      type: "installments";
      deposit: number;
      installments: { days: number; amount: number }[];
    }
  | { type: "onetime"; amount: number };

// Single source of truth for pricing, shared by the configurator and checkout.
export const paymentPlans: Record<string, PaymentPlan> = {
  roadster: { type: "deposit", dueToday: 15000, wire: 35000, wireDays: 14 },
  "roadster-performance": {
    type: "installments",
    deposit: 50000,
    installments: [
      { days: 15, amount: 50000 },
      { days: 30, amount: 50000 },
    ],
  },
  "roadster-founder": { type: "onetime", amount: 150000 },
};

export function totalForPlan(plan: PaymentPlan): number {
  if (plan.type === "deposit") return plan.dueToday + plan.wire;
  if (plan.type === "installments")
    return (
      plan.deposit + plan.installments.reduce((sum, i) => sum + i.amount, 0)
    );
  return plan.amount;
}
