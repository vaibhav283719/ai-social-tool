import { getDemoUser } from "@/lib/demo-store";
import { TOOL_DEFINITIONS } from "@/lib/tool-catalog";

export default function DashboardPage() {
  const user = getDemoUser();
  const totalToolRuns = user.usage.length;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">User Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border p-4">Credits Balance: <strong>{user.credits}</strong></div>
        <div className="rounded-lg border p-4">Plan: <strong>{user.plan}</strong></div>
        <div className="rounded-lg border p-4">Tool Runs: <strong>{totalToolRuns}</strong></div>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        Tool Library currently includes {TOOL_DEFINITIONS.length} launch-ready modules with API access,
        usage tracking, exports, and monetization hooks.
      </p>
    </section>
  );
}
