// app/partnerwithus/page.jsx

"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Orbitron } from "next/font/google";
import { useState } from "react";
import BecomePartnerModal from "@/components/BecomePartnerModal";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700", "900"], // choose weights you need
  display: "swap",
});


export default function PartnerWithUs() {

const [isModalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <Navbar />
      <main
        className="flex-grow bg-gray-50 text-gray-900 px-4 sm:px-6 py-8 sm:py-12"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between ml-4">
            <div className="flex-1">
              <h1
                className={`${orbitron.className} font-bold leading-tight`}
                style={{ color: "#650061", fontSize: "clamp(2rem, 6vw, 64.3px)" }}
              >
                Grow With the Future,
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8">
                <h1
                  className={`${orbitron.className} font-bold leading-tight`}
                  style={{ color: "#650061", fontSize: "clamp(2.2rem, 6.5vw, 66.3px)" }}
                >
                  of Smart Living
                </h1>
                <img
                  src="/images/arrow1.png"
                  alt="Arrow"
                  className="w-24 sm:w-32 md:w-[166px] h-auto cursor-pointer mt-4 sm:mt-0 sm:ml-8 md:ml-[180px]"
                  style={{ maxWidth: "166.02px", maxHeight: "142.26px" }}
                />
              </div>
            </div>

            {/* About Us Small Box */}
            <div className="p-4 bg-purple-100 rounded-xl shadow-sm w-full max-w-xs sm:max-w-md md:w-[376px] md:h-[221px] md:ml-auto md:mr-10 mt-6 md:mt-0 overflow-hidden">
              <div className="flex items-center justify-between gap-3 sm:gap-6 p-3 min-w-0">
                <h2
                  className="font-bold flex-1 min-w-0 break-words"
                  style={{ color: "#650061", fontSize: "clamp(1.5rem, 3vw, 31.46px)" }}
                >
                  Partner With Us
                </h2>
                <img
                  src="/images/arrow-bg.png"
                  alt="Arrow Background"
                  className="w-8 h-8 sm:w-[59px] sm:h-[57px] shrink-0"
                />
              </div>

              {/* Paragraph */}
              <p className="text-sm sm:text-base text-gray-700 mt-2 p-3 break-words">
                Collaborate with Lanamai and unlock new growth opportunities.”
              </p>
            </div>
          </div>

          {/* Paragraph neeche hi rahega */}
          <p
            className="mt-2 leading-relaxed text-base sm:text-lg md:text-[20px] ml-4"
            style={{ color: "#650061", fontFamily: "Roboto, sans-serif" }}
          >
            Join hands with Lanamai and bring cutting-edge automation to more
            <br className="hidden md:block" />
            homes and businesses.
          </p>

          {/* Mask Group Image ke right me Hero About Image */}
          <div className="mt-6 flex flex-col lg:flex-row gap-4 items-center">
            <img
              src="/images/partner.png"
              alt="Mask Group"
              className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[1500px] h-auto px-4"
            />

          </div>
          <div className="mt-6 flex flex-col lg:flex-row gap-4 items-center">
            <img
              src="/images/partner2.png"
              alt="Mask Group"
              className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[1500px] h-auto px-4"
            />

          </div>
        </div>
      </main>
      <div className="flex flex-col lg:flex-row items-center">
        <img
          src="/images/partner3.png"
          alt="Mask Group"
          className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[1550px] h-auto"
        />

      </div>
      <div className="flex flex-col lg:flex-row items-center">
        <img
          src="/images/partner4.png"
          alt="Mask Group"
          className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[1550px] h-auto"
        />

      </div>
      <div className="flex flex-col lg:flex-row items-center my-18 mx-12">
        <img
          src="/images/partner5.png"
          alt="Mask Group"
          className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[1200px] h-auto"
        />
      </div>
      <div>
        <div className="flex mx-12 mb-10">
          <button
            onClick={() => setModalOpen(true)}
            className="mb-4 px-6 py-3 text-white font-semibold text-sm sm:text-base md:text-lg w-fit"
            style={{
              borderRadius: "47px",
              background:
                "linear-gradient(90deg, #4B0048, #650061, #4B0048)",
              fontFamily: "Roboto, sans-serif",
            }}
          >
            Become a Partner
          </button>
        </div>

        <BecomePartnerModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
        />
      </div>
      <Footer />
    </div>

  );
}
