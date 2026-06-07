"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { TOOL_BY_SLUG } from "@/lib/tool-catalog";

type ToolResponse = {
  success: boolean;
  data?: {
    textResult: string;
    structuredResult: Record<string, unknown>[];
  };
  error?: string;
};

export default function ToolPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const tool = useMemo(() => TOOL_BY_SLUG[slug], [slug]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ToolResponse["data"]>();

  if (!tool) {
    return <p>Tool not found.</p>;
  }

  async function runTool() {
    try {
      setLoading(true);
      const response = await fetch(`/api/tools/${tool.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, outputFormat: "json" }),
      });

      const payload = (await response.json()) as ToolResponse;
      if (!response.ok || !payload.success || !payload.data) {
        throw new Error(payload.error || "Failed to run tool");
      }

      setResult(payload.data);
      toast.success("Tool completed");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">{tool.name}</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">{tool.description}</p>

      <label className="block text-sm font-medium" htmlFor="tool-prompt">
        Prompt / input
      </label>
      <textarea
        id="tool-prompt"
        className="min-h-32 w-full rounded-md border p-3"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Describe your objective, niche, audience, and output style"
      />
      <button
        type="button"
        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
        onClick={runTool}
        disabled={loading || prompt.length < 3}
      >
        {loading ? "Running..." : `Run ${tool.name}`}
      </button>

      {loading && <div className="animate-pulse rounded-md border p-3 text-sm">Processing request and generating output...</div>}

      {result && (
        <div className="space-y-3 rounded-md border p-4">
          <h2 className="font-medium">Result</h2>
          <p className="whitespace-pre-wrap text-sm">{result.textResult}</p>
          <pre className="overflow-x-auto rounded-md bg-zinc-100 p-3 text-xs dark:bg-zinc-900">
            {JSON.stringify(result.structuredResult, null, 2)}
          </pre>
        </div>
      )}
    </section>
  );
}
