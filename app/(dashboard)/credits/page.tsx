"use client";

import { Card, CardContent, CardHeader } from "@/components/card";
import { Button } from "@/components/button";
import { DataTable } from "@/components/data-table";
import { SubscriptionCard } from "@/components/subscription-card";
import { toast } from "sonner";
import { useState } from "react";

export default function CreditsPage() {
  const creditsBalance = 250;
  const [purchasing, setPurchasing] = useState(false);

  const transactionHistory = [
    {
      id: 1,
      date: "Today 2:30 PM",
      type: "Purchase",
      amount: 100,
      balanceAfter: 250,
    },
    {
      id: 2,
      date: "Yesterday 11:20 AM",
      type: "Tool Usage",
      amount: -5,
      balanceAfter: 150,
    },
    { id: 3, date: "2 days ago", type: "Bonus", amount: 50, balanceAfter: 155 },
    {
      id: 4,
      date: "3 days ago",
      type: "Purchase",
      amount: 500,
      balanceAfter: 105,
    },
  ];

  const creditPackages = [
    { credits: 100, price: 9.99, savings: 0 },
    { credits: 500, price: 39.99, savings: 17 },
    { credits: 1000, price: 69.99, savings: 30 },
  ];

  const handlePurchase = async (credits: number, price: number) => {
    setPurchasing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success(`Successfully purchased ${credits} credits!`);
    } finally {
      setPurchasing(false);
    }
  };

  return (
    <section className="space-y-8">
      <h1 className="text-2xl font-semibold">Credits Management</h1>

      {/* Balance Display */}
      <Card className="border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
        <CardContent className="p-8">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Available Credits
          </p>
          <p className="mt-2 text-6xl font-bold text-blue-600 dark:text-blue-400">
            {creditsBalance}
          </p>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            ≈ ${creditsBalance / 10} in purchasing power
          </p>
        </CardContent>
      </Card>

      {/* Quick Buy Buttons */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Quick Buy</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {creditPackages.map((pkg) => (
            <SubscriptionCard
              key={pkg.credits}
              name={`${pkg.credits} Credits`}
              price={pkg.price}
              period="one-time"
              features={[
                `${pkg.credits} tool credits`,
                `Never expires`,
                `Instant delivery`,
              ]}
              ctaText={`Buy $${pkg.price}`}
              ctaAction={() => handlePurchase(pkg.credits, pkg.price)}
              ctaDisabled={purchasing}
            >
              {pkg.savings > 0 && (
                <p className="mt-3 text-sm font-semibold text-green-600 dark:text-green-400">
                  Save {pkg.savings}% vs single credits
                </p>
              )}
            </SubscriptionCard>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Transaction History</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Last 10 transactions
          </p>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={[
              { key: "date", label: "Date", sortable: true },
              { key: "type", label: "Type", sortable: true },
              {
                key: "amount",
                label: "Amount",
                render: (val) => (
                  <span className={val > 0 ? "text-green-600" : "text-red-600"}>
                    {val > 0 ? "+" : ""}{val}
                  </span>
                ),
              },
              {
                key: "balanceAfter",
                label: "Balance After",
                render: (val) => `${val} credits`,
              },
            ]}
            data={transactionHistory}
            itemsPerPage={10}
          />
        </CardContent>
      </Card>

      {/* Referral Bonus */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Referral Bonus</h2>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Earned</p>
              <p className="mt-1 text-2xl font-bold">500</p>
              <p className="text-xs text-gray-500">credits</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="mt-1 text-2xl font-bold">100</p>
              <p className="text-xs text-gray-500">credits</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Withdrawals</p>
              <p className="mt-1 text-2xl font-bold">400</p>
              <p className="text-xs text-gray-500">credits</p>
            </div>
          </div>
          <div className="mt-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
            <p className="text-sm">
              Share your referral link with friends and earn 50 credits per successful signup!
            </p>
            <Button variant="outline" fullWidth className="mt-3">
              View Referral Program
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Purchase Info */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Bulk Purchase Discounts</h2>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span>100+ credits purchase</span>
              <span className="font-semibold">10% off</span>
            </li>
            <li className="flex justify-between">
              <span>500+ credits purchase</span>
              <span className="font-semibold">17% off</span>
            </li>
            <li className="flex justify-between">
              <span>1000+ credits purchase</span>
              <span className="font-semibold">30% off</span>
            </li>
            <li className="flex justify-between">
              <span>Custom enterprise plans</span>
              <span className="font-semibold">Contact sales</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
