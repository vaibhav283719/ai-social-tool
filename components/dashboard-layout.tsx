import { ReactNode } from "react";
import { Sidebar } from "./sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-[calc(100vh-70px)]">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {title && <h1 className="mb-6 text-3xl font-bold">{title}</h1>}
          {children}
        </div>
      </main>
    </div>
  );
}
