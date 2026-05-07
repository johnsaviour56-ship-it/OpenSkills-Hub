"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/actions/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/learners", label: "Learners" },
  { href: "/courses", label: "Courses" },
  { href: "/attendance", label: "Attendance" },
  { href: "/certificates", label: "Certificates" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-4 py-4">
        <span className="text-base font-semibold text-gray-900">
          OpenSkills Hub
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-4" aria-label="Main navigation">
        {navItems.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              pathname === href
                ? "bg-blue-50 text-blue-700"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-gray-200 px-2 py-4">
        <form action={logout}>
          <button
            type="submit"
            className="w-full rounded-md px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          >
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
