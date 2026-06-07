import type { Metadata } from "next";
import { Toaster } from "sonner";
import { Header } from "@/components/header";
import { AppThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-social-tool.local"),
  title: "AI Social Tool",
  description: "AI-powered social media toolkit with 30+ monetizable tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <AppThemeProvider>
          <Header />
          <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
          <Toaster richColors position="top-right" />
        </AppThemeProvider>
      </body>
    </html>
  );
}
