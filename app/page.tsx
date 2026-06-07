import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">AI-Powered Social Media Toolkit</h1>
      <p className="max-w-2xl text-zinc-600 dark:text-zinc-300">
        Production-oriented SaaS starter inspired by easycomment.ai with tool library, credits,
        monetization workflows, admin dashboard, API endpoints, exports, and analytics foundations.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link className="rounded-md bg-black px-4 py-2 text-white dark:bg-white dark:text-black" href="/dashboard">
          Open Dashboard
        </Link>
        <Link className="rounded-md border px-4 py-2" href="/tools">
          Browse All 30 Tools
        </Link>
        <Link className="rounded-md border px-4 py-2" href="/api/docs">
          API Documentation
        </Link>
      </div>
    </section>
  );
}
