"use client";

import Link from "next/link";
import { useState } from "react";

interface SidebarLink {
  href: string;
  label: string;
  icon?: string;
  children?: SidebarLink[];
}

const links: SidebarLink[] = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/tools", label: "Tools", icon: "🔧" },
  { href: "/credits", label: "Credits", icon: "💳" },
  { href: "/billing", label: "Billing", icon: "📋" },
  { href: "/usage-history", label: "Usage History", icon: "📈" },
  { href: "/referrals", label: "Referrals", icon: "🎁" },
  { href: "/profile", label: "Profile", icon: "👤" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

const adminLinks: SidebarLink[] = [
  { href: "/admin/dashboard", label: "Admin Dashboard", icon: "📊" },
  { href: "/admin/users", label: "Users", icon: "👥" },
  { href: "/admin/analytics", label: "Analytics", icon: "📈" },
  { href: "/admin/moderator", label: "Moderation", icon: "🛡️" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 transition-all ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="h-full overflow-y-auto p-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mb-6 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 w-full"
        >
          {collapsed ? "→" : "←"}
        </button>

        <div className={collapsed ? "hidden" : "mb-8"}>
          <h3 className="mb-4 text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
            Dashboard
          </h3>
          <nav className="space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {link.icon && <span>{link.icon}</span>}
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase text-gray-600 dark:text-gray-400">
            Admin
          </h3>
          <nav className="space-y-2">
            {adminLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {link.icon && <span>{link.icon}</span>}
                {!collapsed && <span>{link.label}</span>}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
