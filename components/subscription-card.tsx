import { ReactNode } from "react";
import { Button } from "./button";
import { Card, CardContent, CardHeader, CardFooter } from "./card";

interface SubscriptionCardProps {
  name: string;
  price: number | string;
  period?: string;
  description?: string;
  features: string[];
  featured?: boolean;
  ctaText?: string;
  ctaAction?: () => void;
  ctaDisabled?: boolean;
  children?: ReactNode;
}

export function SubscriptionCard({
  name,
  price,
  period = "month",
  description,
  features,
  featured = false,
  ctaText = "Get Started",
  ctaAction,
  ctaDisabled = false,
  children,
}: SubscriptionCardProps) {
  return (
    <Card
      className={`relative ${
        featured ? "border-blue-500 bg-blue-50 dark:border-blue-500 dark:bg-blue-950" : ""
      }`}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          Popular
        </div>
      )}
      <CardHeader>
        <h3 className="text-xl font-bold">{name}</h3>
        {description && <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>}
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="text-4xl font-bold">${price}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">per {period}</div>
        </div>
        <ul className="space-y-3">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1 text-green-600">✓</span>
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        {children}
      </CardContent>
      <CardFooter>
        <Button
          fullWidth
          onClick={ctaAction}
          disabled={ctaDisabled}
          variant={featured ? "primary" : "outline"}
        >
          {ctaText}
        </Button>
      </CardFooter>
    </Card>
  );
}
