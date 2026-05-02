"use client";
import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LayoutGrid, Home, FolderOpen } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { useAuth } from "@/hooks/useAuth";

export default function AdminLayout({ children }) {
	const [sidebarOpen, setSidebarOpen] = React.useState(false);
	const { isAuthed, loading, checkAuthStatus } = useAuth();
	const router = useRouter();
	const pathname = usePathname();

	const navItems = [
		{ href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
		{ href: "/admin/products", label: "Products", icon: Home },
		{ href: "/admin/categories", label: "Categories", icon: FolderOpen },
		{ href: "/admin/partner-inquiries", label: "Partner Enquiries", icon: FolderOpen },
		{ href: "/admin/contact-inquiries", label: "Contact Enquiries", icon: FolderOpen },
	];

	// Check if current route is login page
	const isLoginPage = pathname === "/admin/login";

	// Check authentication status on mount (only for non-login pages)
	useEffect(() => {
		if (!isLoginPage) {
			const checkAuth = async () => {
				const isAuthenticated = await checkAuthStatus();
				if (!isAuthenticated) {
					router.push("/admin/login");
				}
			};
			
			checkAuth();
		}
	}, [checkAuthStatus, router, isLoginPage]);

	// For login page, render without authentication checks
	if (isLoginPage) {
		return <>{children}</>;
	}

	// Show loading while checking authentication
	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
					<p className="text-gray-600">Checking authentication...</p>
				</div>
			</div>
		);
	}
	if (!isAuthed) {
		return null; // Will redirect via useEffect
	}

	return (
		<div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
			<AdminHeader
				sidebarOpen={sidebarOpen}
				onToggleSidebar={() => setSidebarOpen((v) => !v)}
			/>
			
			<div className="flex flex-1">
				<AdminSidebar
					items={navItems}
					open={sidebarOpen}
					onNavigate={() => setSidebarOpen(false)}
				/>

				<main className="flex-1 overflow-auto">
					<div className="h-full">
						{children}
					</div>
				</main>
			</div>
		</div>
	);
}

