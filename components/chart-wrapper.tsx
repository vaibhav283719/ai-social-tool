import { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "./card";

interface ChartWrapperProps {
  title: string;
  description?: string;
  children: ReactNode;
  height?: number;
}

export function ChartWrapper({ title, description, children, height = 300 }: ChartWrapperProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
        {description && <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>}
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>{children}</div>
      </CardContent>
    </Card>
  );
}
