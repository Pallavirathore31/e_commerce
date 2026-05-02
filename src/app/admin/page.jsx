"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";

export default function AdminDashboard() {
    const fetchProducts = useAuthStore((s) => s.fetchProducts);
    const products = useAuthStore((s) => s.products);
    const productsLoading = useAuthStore((s) => s.productsLoading);

    const fetchEnquiries = useAuthStore((s) => s.fetchPartnerApplication);
    const enquiries = useAuthStore((s) => s.enquiries);
    const enquiriesLoading = useAuthStore((s) => s.enquiriesLoading);

    const fetchPartnerApplications = useAuthStore((s) => s.fetchPartnerApplications);
    const partnerApplications = useAuthStore((s) => s.partnerApplications);
    const partnerApplicationsLoading = useAuthStore((s) => s.partnerApplicationsLoading);

    useEffect(() => {
        fetchProducts();
        fetchEnquiries();
        fetchPartnerApplications();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const totalProducts = Array.isArray(products) ? products.length : 0;
    const totalEnquiries = Array.isArray(enquiries) ? enquiries.length : 0;
    const totalPartners = Array.isArray(partnerApplications) ? partnerApplications.length : 0;
    const uniqueContacts = (() => {
        const emails = new Set();
        if (Array.isArray(enquiries)) {
            for (const e of enquiries) {
                if (e?.email) emails.add(e.email.toLowerCase());
            }
        }
        if (Array.isArray(partnerApplications)) {
            for (const p of partnerApplications) {
                if (p?.email_address) emails.add(p.email_address.toLowerCase());
            }
        }
        return emails.size;
    })();

    const anyLoading = productsLoading || enquiriesLoading || partnerApplicationsLoading;

    return (
		<div className="h-full bg-gray-50">
			<div className="p-6 lg:p-8">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="mt-2 text-gray-600">Welcome to your admin dashboard. Here's an overview of your system.</p>
				</div>

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
					<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
						<div className="flex items-center">
							<div className="p-3 bg-blue-100 rounded-lg">
								<svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
								</svg>
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Total Products</p>
                                <p className="text-2xl font-bold text-gray-900">{anyLoading ? "…" : totalProducts}</p>
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
						<div className="flex items-center">
							<div className="p-3 bg-green-100 rounded-lg">
								<svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Partner Applications</p>
                                <p className="text-2xl font-bold text-gray-900">{anyLoading ? "…" : totalPartners}</p>
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
						<div className="flex items-center">
							<div className="p-3 bg-purple-100 rounded-lg">
								<svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
								</svg>
							</div>
							<div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Contact Enquiries</p>
                                <p className="text-2xl font-bold text-gray-900">{anyLoading ? "…" : totalEnquiries}</p>
							</div>
						</div>
					</div>
				</div>

				{/* Recent Activity */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					<div className="bg-white rounded-xl shadow-sm border border-gray-200">
						<div className="p-6 border-b border-gray-200">
							<h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
						</div>
						<div className="p-6">
							<div className="space-y-4">
								<div className="flex items-center justify-between">
									<div className="flex items-center">
										<div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
											<span className="text-sm font-medium text-gray-600">#001</span>
										</div>
										<div className="ml-3">
											<p className="text-sm font-medium text-gray-900">Order #001</p>
											<p className="text-xs text-gray-500">2 items • $45.00</p>
										</div>
									</div>
									<span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Completed</span>
								</div>
								<div className="flex items-center justify-between">
									<div className="flex items-center">
										<div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
											<span className="text-sm font-medium text-gray-600">#002</span>
										</div>
										<div className="ml-3">
											<p className="text-sm font-medium text-gray-900">Order #002</p>
											<p className="text-xs text-gray-500">1 item • $25.00</p>
										</div>
									</div>
									<span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Pending</span>
								</div>
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow-sm border border-gray-200">
						<div className="p-6 border-b border-gray-200">
							<h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
						</div>
						<div className="p-6">
							<div className="grid grid-cols-2 gap-4">
						<Link href="/admin/products" className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
							<div className="text-center">
								<svg className="w-8 h-8 text-purple-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
								</svg>
								<p className="text-sm font-medium text-gray-900">Add Product</p>
							</div>
						</Link>
								<button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
									<div className="text-center">
										<svg className="w-8 h-8 text-blue-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
										</svg>
										<p className="text-sm font-medium text-gray-900">View Orders</p>
									</div>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}


