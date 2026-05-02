"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore"; // ✅ import

export default function AdminSidebar({ items = [], open = false, onNavigate }) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user); // ✅ get current user

  return (
    <aside
      className={
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out sm:translate-x-0 sm:static sm:inset-auto sm:w-64 sm:border-r " +
        (open ? " translate-x-0" : " -translate-x-full sm:translate-x-0") +
        " overflow-hidden"   // :point_left: prevents sidebar scroll
      }
    >
      <div className="flex flex-col min-h-full overflow-hidden">

        <nav className="flex-1 px-4 py-6 space-y-2">
          {items.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/" && pathname?.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={
                  "group flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200 " +
                  (active
                    ? "bg-purple-50 text-purple-700 border border-purple-200"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900")
                }
                onClick={onNavigate}
              >
                {Icon ? (
                  <Icon
                    size={20}
                    className={
                      active
                        ? "text-purple-700"
                        : "text-gray-500 group-hover:text-gray-700"
                    }
                  />
                ) : null}
                <span className="font-medium">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user?.email ? user.email.charAt(0).toUpperCase() : "A"}
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">
                {user?.email || "admin@example.com"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
