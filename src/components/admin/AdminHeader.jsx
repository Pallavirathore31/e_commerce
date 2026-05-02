"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Menu, X, LogOut, User } from "lucide-react";

export default function AdminHeader({ sidebarOpen, onToggleSidebar }) {
	const logout = useAuthStore((s) => s.logout);
	const router = useRouter();
	return (
		<header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 z-50">
			<div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
				<div className="flex items-center gap-4">
					<button
						className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 sm:hidden"
						aria-label="Toggle sidebar"
						onClick={onToggleSidebar}
					>
						{sidebarOpen ? <X size={20} /> : <Menu size={20} />}
					</button>
					<div className="flex items-center gap-3">
						<div className="h-8 w-8 rounded bg-purple-600 flex items-center justify-center">
							<span className="text-white font-bold text-sm">A</span>
						</div>
						<span className="text-lg font-semibold tracking-tight text-gray-900">Admin Dashboard</span>
					</div>
				</div>
				
				<div className="flex items-center gap-4">
					
					{/* Logout */}
					<button onClick={async () => { await logout(); router.push("/"); }} className="inline-flex h-10 items-center gap-2 rounded-md bg-purple-600 px-4 text-sm font-medium text-white hover:bg-purple-700 transition-colors">
						<LogOut size={16} />
						<span className="hidden sm:inline">Logout</span>
					</button>
				</div>
			</div>
		</header>
	);
}


