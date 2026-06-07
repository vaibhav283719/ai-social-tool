interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

export function LoadingSpinner({ size = "md", message }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-6 w-6 border-2",
    md: "h-10 w-10 border-3",
    lg: "h-16 w-16 border-4",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <div
        className={`animate-spin rounded-full border-current border-t-transparent ${sizeClasses[size]}`}
        style={{
          borderTop: "transparent",
        }}
      ></div>
      {message && <p className="text-gray-600 dark:text-gray-400">{message}</p>}
    </div>
  );
}
