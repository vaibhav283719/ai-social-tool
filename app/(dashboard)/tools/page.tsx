"use client";

import { Card, CardContent } from "@/components/card";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import Link from "next/link";
import { useState, useMemo } from "react";
import { TOOL_DEFINITIONS, ToolCategory } from "@/lib/tool-catalog";

const CATEGORIES: ToolCategory[] = [
  "content-generation",
  "instagram",
  "engagement",
  "analytics",
  "multi-platform",
  "premium",
];

export default function ToolsLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | "all">("all");
  const [sortBy, setSortBy] = useState<"cost" | "name" | "popular">("popular");

  const filteredTools = useMemo(() => {
    let tools = TOOL_DEFINITIONS.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "cost") {
      tools.sort((a, b) => a.creditsCost - b.creditsCost);
    } else if (sortBy === "name") {
      tools.sort((a, b) => a.name.localeCompare(b.name));
    }

    return tools;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Tool Library</h1>

      {/* Filters */}
      <div className="space-y-4">
        <Input
          label="Search Tools"
          placeholder="Search by name or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as ToolCategory | "all")}
              className="w-full rounded-lg border-2 border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.replace(/-/g, " ").toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "cost" | "name" | "popular")}
              className="w-full rounded-lg border-2 border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="popular">Most Popular</option>
              <option value="cost">By Cost (Low to High)</option>
              <option value="name">By Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Card key={tool.slug}>
              <CardContent className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {tool.name}
                    </h3>
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {tool.category.replace(/-/g, " ")}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{tool.description}</p>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {tool.creditsCost} <span className="text-sm text-gray-600">credits</span>
                  </div>
                  <Link href={`/tools/${tool.slug}`}>
                    <Button fullWidth variant="primary">
                      Launch Tool
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">No tools found matching your search.</p>
        </div>
      )}

      <p className="text-sm text-gray-600 dark:text-gray-400">
        Showing {filteredTools.length} of {TOOL_DEFINITIONS.length} tools
      </p>
    </section>
  );
}
