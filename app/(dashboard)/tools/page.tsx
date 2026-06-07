import { ToolCard } from "@/components/tool-card";
import { TOOL_DEFINITIONS } from "@/lib/tool-catalog";

export default function ToolsLibraryPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Tool Library</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TOOL_DEFINITIONS.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
}
