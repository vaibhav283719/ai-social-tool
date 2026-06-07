import Link from "next/link";
import type { ToolDefinition } from "@/lib/tool-catalog";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <article className="rounded-xl border border-black/10 p-4 dark:border-white/10">
      <h3 className="text-base font-semibold">{tool.name}</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{tool.description}</p>
      <p className="mt-2 text-xs uppercase tracking-wide text-zinc-500">{tool.category.replace("-", " ")} · {tool.creditsCost} credits</p>
      <Link href={`/tools/${tool.slug}`} className="mt-4 inline-flex rounded-md bg-black px-3 py-2 text-sm text-white dark:bg-white dark:text-black">
        Open tool
      </Link>
    </article>
  );
}
