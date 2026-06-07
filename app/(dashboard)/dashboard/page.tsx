"use client";

import { StatsCard } from "@/components/stats-card";
import { Card, CardContent, CardHeader } from "@/components/card";
import { Button } from "@/components/button";
import Link from "next/link";

export default function DashboardPage() {
  // Mock data
  const user = {
    name: "John Doe",
    creditsBalance: 250,
    subscriptionTier: "pro",
    totalToolRuns: 156,
    accountValue: "$1,250",
  };

  const recentActivity = [
    {
      id: 1,
      tool: "AI Caption Generator",
      date: "Today at 2:30 PM",
      result: "✓ Success",
    },
    {
      id: 2,
      tool: "Instagram Followers Export",
      date: "Today at 1:15 PM",
      result: "✓ Success",
    },
    {
      id: 3,
      tool: "Engagement Report Generator",
      date: "Yesterday at 11:20 AM",
      result: "✓ Success",
    },
    {
      id: 4,
      tool: "TikTok Video Downloader",
      date: "Yesterday at 9:45 AM",
      result: "✗ Failed",
    },
    {
      id: 5,
      tool: "AI Hashtag Generator",
      date: "2 days ago at 3:30 PM",
      result: "✓ Success",
    },
  ];

  return (
    <section className="space-y-8">
      {/* Welcome Section */}
      <div className="rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white dark:from-blue-900 dark:to-blue-950">
        <h2 className="text-3xl font-bold">Welcome back, {user.name}! 👋</h2>
        <p className="mt-2 opacity-90">
          You're on the {user.subscriptionTier.toUpperCase()} plan. Start using tools and watch
          your productivity soar.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          label="Credits Balance"
          value={user.creditsBalance}
          icon="💳"
          change={12}
          changeLabel="since last week"
          trend="up"
        />
        <StatsCard
          label="Subscription"
          value={user.subscriptionTier.toUpperCase()}
          icon="⭐"
          change={100}
          changeLabel="value unlocked"
          trend="up"
        />
        <StatsCard
          label="Total Tool Runs"
          value={user.totalToolRuns}
          icon="🔧"
          change={28}
          changeLabel="this month"
          trend="up"
        />
        <StatsCard
          label="Account Value"
          value={user.accountValue}
          icon="💰"
          change={45}
          changeLabel="vs last month"
          trend="up"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-4 text-xl font-semibold">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link href="/credits">
            <Button variant="primary">Buy Credits</Button>
          </Link>
          <Link href="/billing">
            <Button variant="secondary">Upgrade Plan</Button>
          </Link>
          <Link href="/tools">
            <Button variant="outline">Browse Tools</Button>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="mb-4 text-xl font-semibold">Recent Activity</h3>
        <Card>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">{activity.tool}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{activity.date}</p>
                </div>
                <span
                  className={`text-sm font-medium ${
                    activity.result.includes("✓") ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {activity.result}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Upgrade Card */}
      {user.subscriptionTier === "free" && (
        <Card className="border-2 border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
          <CardHeader>
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-100">
              Upgrade to Pro
            </h3>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-yellow-800 dark:text-yellow-200">
              Unlock unlimited tool runs, priority support, and exclusive features with a Pro plan.
            </p>
            <Link href="/billing">
              <Button variant="primary">View Plans</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
