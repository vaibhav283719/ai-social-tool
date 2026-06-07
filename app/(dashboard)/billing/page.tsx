"use client";

import { Card, CardContent, CardHeader } from "@/components/card";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { DataTable } from "@/components/data-table";
import { SubscriptionCard } from "@/components/subscription-card";
import { useState } from "react";

export default function BillingPage() {
  const currentPlan = "pro";
  const [billingAddress, setBillingAddress] = useState({
    name: "John Doe",
    email: "john@example.com",
    address: "123 Main St",
    city: "San Francisco",
    state: "CA",
    zip: "94105",
  });

  const paymentHistory = [
    {
      id: 1,
      date: "2024-06-01",
      amount: 29,
      status: "Paid",
      invoice: "INV-001",
    },
    {
      id: 2,
      date: "2024-05-01",
      amount: 29,
      status: "Paid",
      invoice: "INV-002",
    },
    {
      id: 3,
      date: "2024-04-01",
      amount: 9,
      status: "Paid",
      invoice: "INV-003",
    },
  ];

  const plans = [
    {
      name: "Free",
      price: 0,
      features: [
        "10 credits/month",
        "Basic tools only",
        "Community support",
        "1 API key",
      ],
      current: currentPlan === "free",
    },
    {
      name: "Pro",
      price: 29,
      features: [
        "500 credits/month",
        "All tools",
        "Priority support",
        "5 API keys",
        "Advanced analytics",
      ],
      current: currentPlan === "pro",
      featured: true,
    },
    {
      name: "Business",
      price: 99,
      features: [
        "2000 credits/month",
        "All tools + beta",
        "24/7 support",
        "Unlimited API keys",
        "Custom integrations",
        "Dedicated account manager",
      ],
      current: currentPlan === "business",
    },
  ];

  return (
    <section className="space-y-8">
      <h1 className="text-2xl font-semibold">Billing & Subscription</h1>

      {/* Current Plan */}
      <Card className="border-2 border-blue-500">
        <CardHeader>
          <h2 className="font-semibold text-lg">Current Plan</h2>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold capitalize text-blue-600 dark:text-blue-400">
                {currentPlan}
              </p>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Active subscription • Renews on July 1, 2024
              </p>
            </div>
            <Button variant="primary">Manage Subscription</Button>
          </div>
        </CardContent>
      </Card>

      {/* Plan Comparison */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Available Plans</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <SubscriptionCard
              key={plan.name}
              name={plan.name}
              price={plan.price}
              period="month"
              features={plan.features}
              featured={plan.featured}
              ctaText={plan.current ? "Current Plan" : "Upgrade to " + plan.name}
              ctaDisabled={plan.current}
              ctaAction={() => {
                if (!plan.current) {
                  alert(`Upgrade to ${plan.name} plan`);
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Payment History</h2>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={[
              { key: "date", label: "Date", sortable: true },
              { key: "amount", label: "Amount", render: (val) => `$${val}` },
              { key: "status", label: "Status", sortable: true },
              {
                key: "invoice",
                label: "Invoice",
                render: (val) => (
                  <Button variant="ghost" size="sm">
                    {val}
                  </Button>
                ),
              },
            ]}
            data={paymentHistory}
            itemsPerPage={10}
          />
        </CardContent>
      </Card>

      {/* Billing Address */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Billing Address</h2>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Full Name"
              value={billingAddress.name}
              onChange={(e) =>
                setBillingAddress({ ...billingAddress, name: e.target.value })
              }
            />
            <Input
              label="Email"
              value={billingAddress.email}
              onChange={(e) =>
                setBillingAddress({ ...billingAddress, email: e.target.value })
              }
            />
            <Input
              label="Street Address"
              value={billingAddress.address}
              onChange={(e) =>
                setBillingAddress({ ...billingAddress, address: e.target.value })
              }
            />
            <Input
              label="City"
              value={billingAddress.city}
              onChange={(e) =>
                setBillingAddress({ ...billingAddress, city: e.target.value })
              }
            />
            <Input
              label="State/Province"
              value={billingAddress.state}
              onChange={(e) =>
                setBillingAddress({ ...billingAddress, state: e.target.value })
              }
            />
            <Input
              label="ZIP/Postal Code"
              value={billingAddress.zip}
              onChange={(e) =>
                setBillingAddress({ ...billingAddress, zip: e.target.value })
              }
            />
          </div>
          <Button variant="primary" className="mt-4">
            Save Address
          </Button>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Payment Method</h2>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border-2 border-gray-300 p-4 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Visa ending in 4242</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Expires 12/25</p>
              </div>
              <Button variant="outline">Update</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
