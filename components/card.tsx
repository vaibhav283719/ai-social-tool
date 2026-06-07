import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

interface CardSectionProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }: CardSectionProps) {
  return (
    <div className={`border-b border-gray-200 px-6 py-4 dark:border-gray-800 ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }: CardSectionProps) {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }: CardSectionProps) {
  return (
    <div className={`border-t border-gray-200 px-6 py-4 dark:border-gray-800 ${className}`}>
      {children}
    </div>
  );
}
