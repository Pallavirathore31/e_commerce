"use client";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";

export default function BecomePartnerModal({ isOpen, onClose }) {
  const submitPartnerApplication = useAuthStore((s) => s.submitPartnerApplication);
  const partnerApplyLoading = useAuthStore((s) => s.partnerApplyLoading);
  const partnerApplyError = useAuthStore((s) => s.partnerApplyError);

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const [form, setForm] = useState({
    full_name: "",
    business_type: "",
    company_name: "",
    business_website_portfolio: "",
    email_address: "",
    country_city_state: "",
    phone_number: "",
    business_address: "",
  });

  const [successMsg, setSuccessMsg] = useState("");

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSuccessMsg("");
    const payload = { ...form };
    const result = await submitPartnerApplication(payload);
    if (result?.ok) {
      setSuccessMsg("Submitted successfully");
      // optionally close or reset
      setForm({
        full_name: "",
        business_type: "",
        company_name: "",
        business_website_portfolio: "",
        email_address: "",
        country_city_state: "",
        phone_number: "",
        business_address: "",
      });
      // close modal after short delay
      setTimeout(() => {
        onClose?.();
      }, 1200);
    }
  }

  return (!isOpen || !mounted) ? null : (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
      <div className="bg-[#f5f0f7] rounded-3xl shadow-xl w-[90%] max-w-3xl relative p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        >
          ✕
        </button>

        <h2
          className="text-2xl sm:text-3xl font-bold mb-6"
          style={{ color: "#650061", fontFamily: "Orbitron, sans-serif" }}
        >
          Become a partner
        </h2>

        {/* FORM */}
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={onSubmit}>
          <input name="full_name" value={form.full_name} onChange={onChange} placeholder="Full Name" className="border p-2 rounded" required />
          <input name="business_type" value={form.business_type} onChange={onChange} placeholder="Business Type" className="border p-2 rounded" />
          <input name="company_name" value={form.company_name} onChange={onChange} placeholder="Company Name" className="border p-2 rounded" />
          <input name="business_website_portfolio" value={form.business_website_portfolio} onChange={onChange} placeholder="Business Website / Portfolio" className="border p-2 rounded" />
          <input name="email_address" type="email" value={form.email_address} onChange={onChange} placeholder="Email Address" className="border p-2 rounded" required />
          <input name="country_city_state" value={form.country_city_state} onChange={onChange} placeholder="Country / City / State" className="border p-2 rounded" />
          <input name="phone_number" value={form.phone_number} onChange={onChange} placeholder="Phone Number" className="border p-2 rounded" />
          <input name="business_address" value={form.business_address} onChange={onChange} placeholder="Business Address" className="border p-2 rounded" />

          {partnerApplyError ? (
            <div className="col-span-full text-red-600 text-sm">{partnerApplyError}</div>
          ) : null}
          {successMsg ? (
            <div className="col-span-full text-green-700 text-sm">{successMsg}</div>
          ) : null}

          <button
            type="submit"
            disabled={partnerApplyLoading}
            className="col-span-full mt-4 py-3 text-white font-semibold rounded-full disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(90deg, #4B0048, #650061, #4B0048)",
              fontFamily: "Roboto, sans-serif",
            }}
          >
            {partnerApplyLoading ? "Submitting..." : "Send →"}
          </button>
        </form>
      </div>
    </div>
  );
}
