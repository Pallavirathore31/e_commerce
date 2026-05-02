"use client";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { Orbitron } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

const orbitron = Orbitron({
  weight: ["500", "700", "900"],
  subsets: ["latin"],
});

export default function About() {
  const submitEnquiry = useAuthStore((s) => s.submitEnquiry);
  const enquirySubmitLoading = useAuthStore((s) => s.enquirySubmitLoading);
  const enquirySubmitError = useAuthStore((s) => s.enquirySubmitError);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  function validate(values) {
    const nextErrors = { name: "", email: "", message: "" };
    if (!values.name.trim()) nextErrors.name = "Name is required";
    if (!values.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email";
    }
    if (!values.message.trim()) nextErrors.message = "Message is required";
    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitMessage("");
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) return;
    try {
      const result = await submitEnquiry({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });
      if (result?.ok) {
        setSubmitSuccess(true);
        setSubmitMessage("Thanks! We will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitSuccess(false);
        setSubmitMessage(result?.error || enquirySubmitError || "Something went wrong.");
      }
    } catch (error) {
      setSubmitSuccess(false);
      setSubmitMessage(error.message || "Something went wrong.");
    }
  }

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Main About Content */}
      <main
        className="flex-grow bg-white text-gray-900 px-4 sm:px-6 py-8 sm:py-12"
        style={{
          //backgroundImage: "url('/images/hero-section-about.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="w-full">
          {/* Heading aur About Us ek line me */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
            {/* Left side (Text + Arrow) */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-x-8">
            {/* Left side: Heading + Paragraph */}
            <div className="flex flex-col">
              <h1
                className={`${orbitron.className} font-bold leading-tight`}
                style={{
                  color: "#650061",
                  fontSize: "clamp(2rem, 6vw, 64.3px)",
                }}
              >
                Let's Connect
              </h1>
              <p
                className="mt-2 leading-relaxed text-base sm:text-lg md:text-[20px]"
                style={{ color: "#650061", fontFamily: "Roboto, sans-serif" }}
              >
                Have questions, need support, or want to partner with us? <br />
                We are here to help.
              </p>
            </div>

            {/* Right side: Arrow Image */}
            <img
              src="/images/arrow1.png"
              alt="Arrow"
              className="w-24 sm:w-32 md:w-[166px] h-auto cursor-pointer"
              style={{ maxWidth: "166.02px", maxHeight: "142.26px",marginLeft: "5rem",marginTop: "6rem" }}
            />
          </div>


            {/* About Us Small Box */}
            <div className="p-4 bg-purple-50 rounded-xl shadow-sm w-full max-w-xs sm:max-w-md md:w-[376px] md:h-[221px] md:ml-auto md:mr-10 mt-6 md:mt-0 overflow-hidden">
              {/* Heading + Arrow Flex */}
              <div className="flex items-center justify-between gap-3 sm:gap-6 p-3 min-w-0">
                <h2
                  className="font-extrabold flex-1 min-w-0 break-words"
                  style={{
                    color: "#650061",
                    fontSize: "clamp(1.5rem, 3vw, 31.46px)",
                  }}
                >
                  Get in Touch
                </h2>
                <img
                  src="/images/arrow-bg.png"
                  alt="Arrow Background"
                  className="w-8 h-8 sm:w-[59px] sm:h-[57px] shrink-0"
                />
              </div>

              {/* Paragraph */}
              <p className="text-sm sm:text-base text-gray-700 mt-2 p-3 break-words">
                Collaborate with Lanamai and unlock new growth opportunities.
              </p>
            </div>
          </div>

          {/* Hero visual with form stacked below */}
          <div className="mt-6 w-full relative">
           <div className="w-full ">
            <img
              src="/images/hero-contact.png"
              alt="Contact visual"
              className="w-full h-auto rounded-2xl shadow-lg"
            />
            </div>

            <div className="flex flex-col lg:flex-row gap-10 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
              <div className="col-span-5 lg:col-span-5 relative mt-6 pb-24">
              <h2
                className="absolute top-0 left-0 text-6xl sm:text-5xl tracking-wider opacity-15 select-none"
                style={{
                  color: "#650061",
                  fontFamily: "Orbitron, sans-serif",
                }}
              >
                How it works
              </h2>
              <h2
                className="relative text-3xl sm:text-4xl tracking-tight z-10 mb-6 mt-6 text-start"
                style={{
                  color: "#650061",
                  fontFamily: "Orbitron, sans-serif",
                }}
              >
                How it works
              </h2>
              <div className="text-start mt-12">
                <div className="text-start mt-12">
                  <div className="flex items-start mb-8 relative">
                    <div
                      className="absolute left-[7px] w-[1px]"
                      style={{
                        backgroundColor: "#650061",
                        top: "20px",
                        height: "calc(100% + 13px)",
                      }}
                    ></div>
                    <div
                      className="w-4 h-4 rounded-full mr-4 z-10 flex items-center justify-center flex-shrink-0"
                      style={{ border: "2px solid #650061" }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#650061" }}
                      ></div>{" "}
                    </div>
                    <div className="flex-1 max-w-sm">
                      <p
                        className="font-bold mb-1"
                        style={{ color: "#650061" }}
                      >
                        We prepare a proposal
                      </p>
                      <p className="text-gray-600">
                        Based on your inputs, we'll share a tailored plan with
                        scope, timeline, and budget.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start mb-8 relative">
                    <div
                      className="absolute left-[7px] w-[1px]"
                      style={{
                        backgroundColor: "#650061",
                        top: "20px",
                        height: "calc(100% + 13px)",
                      }}
                    ></div>
                    <div
                      className="w-4 h-4 rounded-full mr-4 z-10 flex items-center justify-center flex-shrink-0"
                      style={{ border: "2px solid #650061" }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#650061" }}
                      ></div>
                    </div>
                    <div className="flex-1 max-w-sm">
                      <p
                        className="font-bold mb-1"
                        style={{ color: "#650061" }}
                      >
                        We discuss together
                      </p>
                      <p className="text-gray-600">
                        A quick call to explore your vision and align on the
                        best approach.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start relative">
                    <div
                      className="w-4 h-4 rounded-full mr-4 z-10 flex items-center justify-center flex-shrink-0"
                      style={{ border: "2px solid #650061" }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#650061" }}
                      ></div>
                    </div>
                    <div className="flex-1 max-w-sm">
                      <p
                        className="font-bold mb-1"
                        style={{ color: "#650061" }}
                      >
                        We discuss together
                      </p>
                      <p className="text-gray-600 pb-26">
                        A quick call to explore your vision and align on the
                        best approach.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full sm:max-w-md lg:max-w-[420px] bg-white rounded-2xl shadow-2xl border  p-4 sm:p-5 md:p-6 relative z-10 mx-auto lg:ml-auto lg:mr-0 -translate-x-1 -translate-y-20 max-h-[500px] "
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #C6B7C5 100%)",
              borderColor: "#504B57",
              borderWidth: "0.88px",
            }}>
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: "#650061" }}
            >
                Contact us
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-gray-700 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-md px-3 py-3 text-sm outline-none transition focus:ring-2 ${
                      errors.name
                        ? "border-red-500 ring-red-200"
                        : "border-gray-300 focus:border-[#650061] ring-[#650061]/20"
                    }`}
                    placeholder="Your name"
                    style={{
                    border: "0.88px solid #504B57"
                  }}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-gray-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full rounded-md border px-3 py-3 text-sm outline-none transition focus:ring-2 ${
                      errors.email
                        ? "border-red-500 ring-red-200"
                        : "border-gray-300 focus:border-[#650061] ring-[#650061]/20"
                    }`}
                    placeholder="you@example.com"
                    style={{
                    border: "0.88px solid #504B57"
                  }}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-gray-700 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6} 
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full resize-y rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2 ${
                      errors.message
                        ? "border-red-500 ring-red-200"
                        : "border-gray-300 focus:border-[#650061] ring-[#650061]/20"
                    }`}
                    placeholder="How can we help?"
                    style={{
                    border: "0.88px solid #504B57"
                  }}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={enquirySubmitLoading}
                  className="w-full rounded-md bg-[#650061] text-white text-sm font-semibold py-3 hover:bg-[#52104e] active:bg-[#4a0e47] transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {enquirySubmitLoading ? "Sending…" : "Send"}
                </button>

                {(submitMessage || enquirySubmitError) && (
                  <p
                    className={`text-xs ${
                      submitSuccess && !enquirySubmitError ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {submitMessage || enquirySubmitError}
                  </p>
                )}
              </form>
            </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
