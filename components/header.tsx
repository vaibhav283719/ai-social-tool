import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-black/10 bg-white/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-black/70">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Link href="/" className="font-semibold tracking-tight">
          AI Social Tool
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/tools">Tools</Link>
          <Link href="/credits">Credits</Link>
          <Link href="/billing">Billing</Link>
          <Link href="/usage-history">Usage</Link>
          <Link href="/admin/dashboard">Admin</Link>
        </div>
      </nav>
    </header>
  );
}
