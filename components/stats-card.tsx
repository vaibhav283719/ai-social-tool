import { ReactNode } from "react";

interface StatsCardProps {
  icon?: ReactNode;
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  trend?: "up" | "down";
}

export function StatsCard({
  icon,
  label,
  value,
  change,
  changeLabel,
  trend,
}: StatsCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
          {change !== undefined && (
            <p
              className={`mt-2 text-sm font-medium ${
                trend === "up"
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {trend === "up" ? "↑" : "↓"} {change}% {changeLabel}
            </p>
          )}
        </div>
        {icon && <div className="text-3xl text-blue-600 dark:text-blue-400">{icon}</div>}
      </div>
    </div>
  );
}
