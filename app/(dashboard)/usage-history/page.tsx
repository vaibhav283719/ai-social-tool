import { getDemoUser } from "@/lib/demo-store";

export default function UsageHistoryPage() {
  const usage = getDemoUser().usage;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Usage History</h1>
      {usage.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-300">No tool usage yet.</p>
      ) : (
        <ul className="space-y-2">
          {usage.map((item, index) => (
            <li key={`${item.createdAt}-${index}`} className="rounded-md border p-3 text-sm">
              <strong>{item.tool}</strong> · {item.creditsSpent} credits · {new Date(item.createdAt).toLocaleString()}
              <p className="mt-1 text-zinc-600 dark:text-zinc-300">{item.prompt}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
