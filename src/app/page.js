// If this file (or Navbar/Footer) uses client-only hooks, keep "use client".
// Otherwise you can remove this line to let the page be server-rendered.
"use client";

import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Play } from "lucide-react";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <section className="relative px-0">
          <div className="relative w-full h-[300px] xs:h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] xl:h-[800px] 2xl:h-[900px] overflow-hidden">
            <Image
              src="/images/hero section.png"
              alt="Lanamai smart living"
              fill
              priority
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-full flex items-center z-10">
              <div className="w-full px-4 xs:px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
                <div className="max-w-7xl mx-auto">
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 xs:bottom-6 sm:bottom-8 md:bottom-10 left-1/2 transform -translate-x-1/2 w-full flex justify-center z-20 px-4">
              <p
                className="mt-2 xs:mt-3 sm:mt-4 max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-center drop-shadow pt-4 px-4 sm:px-0"
                style={{
                  color: "#30102F",
                  fontFamily: "Roboto, sans-serif",
                  fontStyle: "italic",
                }}
              >
                Switches, locks, sensors that make everywhere effortless, stylish,
                and secure.
              </p>
            </div>
          </div>

          {/* arrow below hero */}
          <div className="flex flex-col items-center gap-4 mt-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-purple-400 text-purple-900 rounded-full hover:bg-purple-50 transition">
                <span
                  className="w-6 h-6 flex items-center justify-center rounded-full text-white"
                  style={{
                    background: "linear-gradient(135deg, #271026 0%, #650061 100%)",
                  }}
                >
                  <Play size={14} fill="white" />
                </span>
                <span className="text-sm font-medium">Watch Video</span>
              </button>
              <Image
                src="/images/arrow1.png"
                alt="arrow pointing down"
                width={70}
                height={70}
                priority
                className="object-contain mt-6 sm:mt-10"
              />
            </div>
          </div>

        </section>

        {/* Features Section */}
        <section className="px-6 sm:px-10 md:px-16 lg:px-24 bg-gray-50 relative">
          <div className="relative text-center">
            <h2
              className="absolute inset-0 hidden sm:flex justify-center items-center 
               text-4xl sm:text-6xl lg:text-8xl font-bold tracking-wider 
               opacity-15 select-none whitespace-nowrap"
              style={{ color: "#650061", zIndex: 0, fontFamily: "Orbitron, sans-serif" }}
            >
              Why Choose Lanamai?
            </h2>
            <h2
              className="relative text-3xl sm:text-1xl md:text-3xl lg:text-5xl font-bold tracking-tight z-10 pt-16"
              style={{ color: "#650061", zIndex: 10, fontFamily: "Orbitron, sans-serif" }}
            >
              Why Choose Lanamai?
            </h2> 

            
          </div>
          <div className="max-w-6xl mx-auto mb-1 relative z-10 px-4 sm:px-6">
            <p
              className="text-center text-sm mt-3"
              style={{ color: "#30102F", fontFamily: "roboto, sans-serif" }}
            >
              At Lanamai, we bring technology and design together to create smarter and
              more comfortable spaces
            </p>

            <div className="relative mt-12">
              <div className="hidden sm:grid sm:grid-cols-2 gap-8 md:gap-6">
                {/* Card 1 - Hover swap */}
                <div className="group relative rounded-2xl overflow-hidden transform transition-transform duration-300 hover:-translate-y-1 cursor-pointer">
                  <div className="relative w-full h-60 sm:h-72 md:h-80">
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-100 group-hover:opacity-0 will-change-opacity">
                      <Image
                        src="/images/1.png"
                        alt="Effortless Control"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.35), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>

                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100 will-change-opacity">
                      <Image
                        src="/images/squareaf1.png"
                        alt="Effortless Control - after"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="pointer-events-none absolute -right-0 -bottom-0 rounded-full"
                        style={{
                          width: "14.5rem",
                          height: "14.5rem",
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.35), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="group relative rounded-2xl overflow-hidden transform transition-transform duration-300 hover:-translate-y-1">
                  <div className="relative w-full h-64 sm:h-72 md:h-80">
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-100 group-hover:opacity-0">
                      <Image
                        src="/images/square2.png"
                        alt="Stylish Design"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.35), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                      <Image
                        src="/images/squareaf2.png"
                        alt="Stylish Design - after"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="pointer-events-none absolute -right-12 -bottom-12 rounded-full"
                        style={{
                          width: "14rem",
                          height: "14rem",
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.20), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="group relative rounded-2xl overflow-hidden transform transition-transform duration-300 hover:-translate-y-1">
                  <div className="relative w-full h-64 sm:h-72 md:h-80">
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-100 group-hover:opacity-0">
                      <Image
                        src="/images/square3.png"
                        alt="Trusted Security"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.35), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                      <Image
                        src="/images/squareaf3.png"
                        alt="Trusted Security - after"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="pointer-events-none absolute -right-12 -bottom-12 rounded-full"
                        style={{
                          width: "14rem",
                          height: "14rem",
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.20), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="group relative rounded-2xl overflow-hidden transform transition-transform duration-300 hover:-translate-y-1">
                  <div className="relative w-full h-64 sm:h-72 md:h-80">
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-100 group-hover:opacity-0">
                      <Image
                        src="/images/square4.png"
                        alt="Quick Setup"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.35), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                      <Image
                        src="/images/squareaf4.png"
                        alt="Quick Setup - after"
                        fill
                        className="object-cover object-center"
                        priority
                      />
                      <div
                        className="pointer-events-none absolute -right-12 -bottom-12 rounded-full"
                        style={{
                          width: "14rem",
                          height: "14rem",
                          background:
                            "radial-gradient(closest-side, rgba(218,168,221,0.20), transparent 55%)",
                          mixBlendMode: "screen",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop central image (hidden on mobile) */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden sm:block">
                <div className="relative w-36 sm:w-48 md:w-56 lg:w-64 xl:w-72 2xl:w-80 aspect-square">
                  <Image
                    src="/images/off.png"
                    alt="Central control"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Decorative rings (hidden on mobile) */}
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none hidden sm:block"
              >
                <div className="w-28 sm:w-32 md:w-36 lg:w-48 xl:w-56 2xl:w-64 h-auto rounded-full border-2 border-white/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-36 sm:w-40 md:w-44 lg:w-56 xl:w-64 2xl:w-72 h-auto rounded-full border border-white/10" />
                </div>
              </div>
              <div className="pointer-events-none absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 block sm:hidden">
                <div className="relative w-44 h-44 aspect-square">
                  <Image
                    src="/images/landing-mobile.png"
                    alt="Central mobile control"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className=" min-h-screen flex flex-col bg-white">

        <section className="xs:py-14 sm:py-10 md:py-14 lg:py-14 py-10 relative">
          <div className="w-full mt-8">
            <Image
              src="/images/smart-living.png"
              alt="From Vision to Reality"
              width={1920}
              height={786}
              className="w-full h-auto object-cover"
              style={{ backgroundColor: "#FFFFFF" }}
            />
          </div>
        </section>

        <section className="">
          <div className="relative text-center my-8">
            <h2
              className="absolute inset-0 flex justify-center items-center 
               text-4xl sm:text-6xl lg:text-8xl font-bold tracking-wider 
               opacity-15 select-none whitespace-nowrap"
              style={{ color: "#650061", zIndex: 0, fontFamily: "Orbitron, sans-serif" }}
            >
              Our Smart Solutions
            </h2>
            <h2
              className="relative text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight z-10 pt-24"
              style={{ color: "#650061", zIndex: 10, fontFamily: "Orbitron, sans-serif" }}
            >
              Our Smart Solutions
            </h2>
            <p className="text-center pt-2 text-sm sm:text-base lg:text-lg" style={{ color: "#30102F" }}>
              A complete range of Automation products for modern living
            </p>
          </div>


          <div className="flex justify-center">
            <Image
              src="/images/device.png"
              alt="From Vision to Reality"
              width={600}
              height={400}
              className="h-auto object-contain w-80 sm:w-100 md:w-300 lg:w-500 px-4"
            />
          </div>
        </section>

        <section className="xs:py-16 sm:py-10 md:py-4 relative">
          <div className="w-full mt-8">
            <Image
              src="/images/smart-design.png"
              alt="From Vision to Reality"
              width={1920}
              height={786}
              className="w-full h-auto object-cover"
              style={{ backgroundColor: "#FFFFFF" }}
            />
          </div>
        </section>

        <section
          className="relative text-white px-6 sm:px-10 md:px-20 flex flex-col items-center"
          style={{
            background: "linear-gradient(90deg, #271026 0%, #650061 100%)",
          }}
        >

        </section>

        <section className="pb-40">
          <div className="relative text-center">
            <h2
              className="absolute inset-0 flex justify-center items-center text-2xl sm:text-1xl md:text-4xl lg:text-7xl font-bold tracking-wider opacity-15 select-none whitespace-nowrap"
              style={{
                color: "#650061",
                zIndex: 0,
                fontFamily: "Orbitron, sans-serif",
              }}
            >
              Trusted by People Everywhere
            </h2>

            <h2
              className="relative text-1xl sm:text-1xl md:text-2xl lg:text-4xl tracking-tight z-10 pt-20"
              style={{ color: "#650061", zIndex: 10, fontFamily: "Orbitron, sans-serif" }}
            >
              Trusted by People Everywhere
            </h2>
            <p className="text-center pt-2" style={{ color: "#30102F" }}>See why People love living with Lanamai</p>

          </div>

        </section>
        <div className="relative">
          <div className="absolute inset-x-0 -bottom-12 flex justify-center z-20 pointer-events-none">
            <div className="w-60 sm:w-60 md:w-400 lg:w-[600px]">
              <Image
                src="/images/section-between.png"
                alt="Section divider"
                width={200}
                height={160}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
          <section
            className="relative text-white px-6 sm:px-10 md:px-20 flex flex-col items-center pt-16"
            style={{
              background: "linear-gradient(90deg, #271026 0%, #650061 100%)",
            }}
          >

          </section>
        </div>
        <section
          className="relative text-white px-6 sm:px-10 md:px-20 flex flex-col items-center pt-20"
          style={{
            background: "linear-gradient(90deg, #271026 0%, #650061 100%)",
          }}
        >
          <div className="flex justify-center">
            <Image
              src="/images/lights-1.png"
              alt="From Vision to Reality"
              width={650}
              height={400}
              className="h-auto object-contain w-80 sm:w-80 md:w-200 lg:w-500 py-30"
            />
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}