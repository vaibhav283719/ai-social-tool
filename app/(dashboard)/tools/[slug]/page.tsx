"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { TOOL_BY_SLUG } from "@/lib/tool-catalog";
import { Card, CardContent, CardHeader } from "@/components/card";
import { Button } from "@/components/button";
import { Modal } from "@/components/modal";
import { LoadingSpinner } from "@/components/loading-spinner";
import { DataTable } from "@/components/data-table";
import { ToolExecutionForm } from "@/components/tool-execution-form";

type ToolResponse = {
  success: boolean;
  data?: {
    textResult: string;
    structuredResult: Record<string, unknown>[];
  };
  error?: string;
};

const TOOL_FEATURES: Record<string, string[]> = {
  "ai-caption-generator": [
    "AI-powered content generation",
    "Multi-style caption options",
    "Hashtag bundle creation",
    "Emoji enhancement",
  ],
  "instagram-followers-export": [
    "Export public followers lists",
    "CSV, Excel, and JSON formats",
    "Large account support",
    "Detailed follower metadata",
  ],
};

const TOOL_USECASES: Record<string, string[]> = {
  "ai-caption-generator": [
    "Generate engaging captions for Instagram posts",
    "Create TikTok video descriptions",
    "Build Twitter thread content",
    "Develop LinkedIn professional posts",
  ],
  "instagram-followers-export": [
    "Analyze audience demographics",
    "Create competitor analysis reports",
    "Build influencer outreach lists",
    "Track audience growth patterns",
  ],
};

export default function ToolPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const tool = useMemo(() => TOOL_BY_SLUG[slug], [slug]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ToolResponse["data"]>();
  const [resultModal, setResultModal] = useState(false);

  const creditsBalance = 250;
  const creditsRequired = tool?.creditsCost || 0;

  const pastRuns = [
    { id: 1, date: "Today 2:30 PM", status: "Success", creditsUsed: creditsRequired },
    { id: 2, date: "Yesterday 11:20 AM", status: "Success", creditsUsed: creditsRequired },
    { id: 3, date: "2 days ago", status: "Failed", creditsUsed: 0 },
  ];

  if (!tool) {
    return <div className="text-center py-12">Tool not found.</div>;
  }

  async function runTool(data: Record<string, string | number>) {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setResult({
        textResult: "Generated content: Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        structuredResult: [{ content: "Sample result", timestamp: new Date().toISOString() }],
      });
      setResultModal(true);
      toast.success("Tool completed successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  const features = TOOL_FEATURES[slug] || [
    "Advanced processing",
    "Real-time results",
    "Export capabilities",
  ];
  const usecases = TOOL_USECASES[slug] || ["Professional use", "Analytics tracking", "Performance optimization"];

  return (
    <section className="space-y-8">
      {/* Tool Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{tool.name}</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{tool.description}</p>
            </div>
            <div className="text-4xl">🔧</div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Features */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-lg">Key Features</h2>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 text-green-600">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Use Cases */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-lg">Use Cases</h2>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {usecases.map((usecase, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1">→</span>
                    <span>{usecase}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Execution Form */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-lg">Execute Tool</h2>
            </CardHeader>
            <CardContent>
              <ToolExecutionForm
                fields={[
                  {
                    name: "prompt",
                    label: "Prompt / Input",
                    type: "textarea",
                    required: true,
                    placeholder: "Enter your request or input data...",
                    description: "Describe what you want the tool to do",
                  },
                  {
                    name: "style",
                    label: "Style (Optional)",
                    type: "text",
                    placeholder: "e.g., professional, casual, creative",
                  },
                ]}
                creditsRequired={creditsRequired}
                creditsBalance={creditsBalance}
                onExecute={runTool}
              />
            </CardContent>
          </Card>

          {/* Past Runs */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-lg">Past Runs</h2>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={[
                  { key: "date", label: "Date", sortable: true },
                  { key: "status", label: "Status", sortable: true },
                  {
                    key: "creditsUsed",
                    label: "Credits Used",
                    render: (val) => `${val} credits`,
                  },
                ]}
                data={pastRuns}
                itemsPerPage={5}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Credits Info */}
          <Card className="border-blue-300 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
            <CardContent className="p-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">Credits Balance</p>
              <p className="mt-1 text-3xl font-bold text-blue-600 dark:text-blue-400">
                {creditsBalance}
              </p>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                This tool requires{" "}
                <span className="font-bold text-blue-600">{creditsRequired}</span> credits per run
              </p>
              <Button
                fullWidth
                variant="primary"
                className="mt-4"
                onClick={() => window.location.href = "/credits"}
              >
                Buy More Credits
              </Button>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardContent className="space-y-3 p-6">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Category</p>
                <p className="font-semibold capitalize">{tool.category.replace(/-/g, " ")}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Cost per Run</p>
                <p className="font-semibold">{creditsRequired} credits</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Runs Allowed</p>
                <p className="font-semibold">{Math.floor(creditsBalance / creditsRequired)} max</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Results Modal */}
      <Modal
        isOpen={resultModal}
        onClose={() => setResultModal(false)}
        title="Tool Results"
        size="lg"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(result?.textResult || "");
                toast.success("Copied to clipboard");
              }}
            >
              Copy
            </Button>
            <Button variant="primary" onClick={() => setResultModal(false)}>
              Close
            </Button>
          </>
        }
      >
        {loading ? (
          <LoadingSpinner message="Processing..." />
        ) : result ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Result</h3>
              <p className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                {result.textResult}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const csv = "data:text/csv," + encodeURIComponent(JSON.stringify(result));
                  const link = document.createElement("a");
                  link.href = csv;
                  link.download = "results.csv";
                  link.click();
                }}
              >
                Export CSV
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const json = "data:text/json," + encodeURIComponent(JSON.stringify(result));
                  const link = document.createElement("a");
                  link.href = json;
                  link.download = "results.json";
                  link.click();
                }}
              >
                Export JSON
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
