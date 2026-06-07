export default function BillingPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Billing & Payments</h1>
      <p>
        Stripe recurring subscriptions and one-time credit bundles are exposed through
        <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 dark:bg-zinc-900">/api/stripe/webhook</code>
        and related billing integrations.
      </p>
    </section>
  );
}
