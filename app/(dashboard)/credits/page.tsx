import { CREDIT_BUNDLES, PLAN_LIMITS } from "@/lib/credits";

export default function CreditsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Credits System</h1>
      <p>Freemium includes 10 credits/month. Upgrade or buy bundles anytime.</p>
      <div className="grid gap-3 md:grid-cols-4">
        {Object.entries(PLAN_LIMITS).map(([name, plan]) => (
          <div key={name} className="rounded-lg border p-4">
            <h2 className="font-semibold capitalize">{name}</h2>
            <p>{plan.monthlyCredits} credits/mo</p>
            <p>${plan.monthlyPriceUsd.toFixed(2)}/mo</p>
          </div>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {CREDIT_BUNDLES.map((bundle) => (
          <div key={bundle.id} className="rounded-lg border p-4">
            <h3 className="font-medium">{bundle.credits} credits</h3>
            <p>${bundle.usd}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
