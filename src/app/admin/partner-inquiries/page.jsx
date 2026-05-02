"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function PartnerInquiriesPage() {
  const fetchPartnerApplications = useAuthStore((s) => s.fetchPartnerApplications);
  const partnerApplications = useAuthStore((s) => s.partnerApplications);
  const loading = useAuthStore((s) => s.partnerApplicationsLoading);
  const error = useAuthStore((s) => s.partnerApplicationsError);

  useEffect(() => {
    fetchPartnerApplications();
  }, [fetchPartnerApplications]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4" style={{ color: "#650061" }}>Partner Applications</h1>
      {loading ? (
        <div>Loading…</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">Full Name</th>
                <th className="text-left p-3">Email</th>
                <th className="text-left p-3">Business Type</th>
                <th className="text-left p-3">Company</th>
                <th className="text-left p-3">Phone</th>
                <th className="text-left p-3">Applied At</th>
              </tr>
            </thead>
            <tbody>
              {(partnerApplications || []).map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-3">{p.full_name}</td>
                  <td className="p-3">{p.email_address}</td>
                  <td className="p-3">{p.business_type || "-"}</td>
                  <td className="p-3">{p.company_name || "-"}</td>
                  <td className="p-3">{p.phone_number || "-"}</td>
                  <td className="p-3">{new Date(p.application_date || p.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {(!partnerApplications || partnerApplications.length === 0) && (
                <tr><td className="p-3" colSpan={6}>No records</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


