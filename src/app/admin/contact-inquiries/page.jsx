"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function ContactInquiriesPage() {
  const fetchEnquiries = useAuthStore((s) => s.fetchEnquiries || s.fetchPartnerApplication);
  const enquiries = useAuthStore((s) => s.enquiries);
  const loading = useAuthStore((s) => s.enquiriesLoading);
  const error = useAuthStore((s) => s.enquiriesError);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4" style={{ color: "#0a060aff" }}>Contact Inquiries</h1>
      {loading ? (
        <div>Loading…</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Email</th>
                <th className="text-left p-3">Message</th>
                <th className="text-left p-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {(enquiries || []).map((e) => (
                <tr key={e.id} className="border-t">
                  <td className="p-3">{e.name}</td>
                  <td className="p-3">{e.email}</td>
                  <td className="p-3">{e.message}</td>
                  <td className="p-3">{new Date(e.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {(!enquiries || enquiries.length === 0) && (
                <tr><td className="p-3" colSpan={4}>No records</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


