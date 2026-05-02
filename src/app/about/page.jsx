import { Orbitron } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";   

const orbitron = Orbitron({
  weight: ["500", "700", "900"],
  subsets: ["latin"],
});

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main About Content */}
      <main
        className="flex-grow bg-gray-50 text-gray-900 px-4 sm:px-6 py-8 sm:py-12"
        style={{
          backgroundImage: "url('/images/hero-section-about.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div>
          {/* Heading aur About Us ek line me */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
            {/* Left side (Text + Arrow) */}
            <div className="flex-1">
              <h1
                className={`${orbitron.className} font-bold leading-tight`}
                style={{ color: "#FFFFFF", fontSize: "clamp(2rem, 6vw, 64.3px)" }}
              >
                Smarter Homes,
              </h1>

              {/* Made Simple + Arrow ek line me */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <h1
                  className={`${orbitron.className} font-bold leading-tight`}
                  style={{ color: "#FFFFFF", fontSize: "clamp(2.2rem, 6.5vw, 66.3px)" }}
                >
                  Made Simple
                </h1>
                <img
                  src="/images/white-arrow.png"
                  alt="Arrow"
                  className="w-24 sm:w-32 md:w-[166px] h-auto cursor-pointer mt-4 sm:mt-0 sm:ml-8 md:ml-[180px]"
                  style={{ maxWidth: "166.02px", maxHeight: "142.26px" }}
                />
              </div>
            </div>

            {/* About Us Small Box */}
            <div className="p-4 bg-purple-50 rounded-xl shadow-sm w-full max-w-xs sm:max-w-md md:w-[376px] md:h-[221px] md:ml-auto md:mr-10 mt-6 md:mt-0 overflow-hidden">
              {/* Heading + Arrow Flex */}
              <div className="flex items-center justify-between gap-3 sm:gap-6 p-3 min-w-0">
                <h2
                  className="font-extrabold flex-1 min-w-0 break-words"
                  style={{ color: "#650061", fontSize: "clamp(1.5rem, 3vw, 31.46px)" }}
                >
                  About Us
                </h2>
                <img
                  src="/images/arrow-bg.png"
                  alt="Arrow Background"
                  className="w-8 h-8 sm:w-[59px] sm:h-[57px] shrink-0"
                />
              </div>

              {/* Paragraph */}
              <p className="text-sm sm:text-base text-gray-700 mt-2 p-3 break-words">
                Technology that blends into your lifestyle — seamless, stylish, and effortless.
              </p>
            </div>
          </div>

          {/* Paragraph neeche hi rahega */}
          <p
            className="mt-6 leading-relaxed text-base sm:text-lg md:text-[20px]"
            style={{ color: "#FFFFFF", fontFamily: "Roboto, sans-serif" }}
          >
            At Lanamai, we believe technology should blend seamlessly into your
            life. That’s why<br className="hidden md:block" />
            we create smart solutions that are effortless, stylish, and built
            for everyday comfort.
          </p>

          {/* Mask Group Image ke right me Hero About Image */}
          <div className="mt-6 flex flex-col lg:flex-row gap-4 items-center">
            <img
              src="/images/mask-group.png"
              alt="Mask Group"
              className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[902px] h-auto"
            />
            <img
              src="/images/hero-about.png"
              alt="Hero About"
              className="w-full max-w-[250px] md:max-w-[300px] lg:max-w-[376px] h-auto"
            />
          </div>
        </div>
      </main>
      {/* Our Mission */}
      <section className="px-4 xs:px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 pt-6 xs:pt-8 sm:pt-10 md:pt-12 lg:pt-16 bg-white relative">
        {/* Image Section */}
        <div className="flex justify-center mt-8 w-full px-4">
          <Image
            src="/images/our-mission.png"
            alt="Our Mission"
            width={1310}
            height={786}
            className="mx-auto"
            style={{ backgroundColor: "#FFFFFF" }}
          />
        </div>
      </section>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-12 bg-white">
        <div className="grid grid-cols-5 gap-10 items-start">
          {/* Left Side (3/5 width) */}
          <div className="col-span-5 lg:col-span-3 grid grid-cols-1 gap-4">
            {/* Top big image */}
            <div className="relative rounded-xl overflow-hidden inline-block">
              <Image
                src="/images/why-lanmai-1.png"
                alt="Smart home interior"
                width={750}
                height={248}
                className="w-full h-auto"
              />
            </div>

            {/* Bottom two small images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src="/images/why-lanmai-2.png"
                  alt="Quick setup"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src="/images/why-lanmai-3.png"
                  alt="Durable and sustainable"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Side (2/5 width) */}
          <div className="col-span-5 lg:col-span-2 relative mt-6">
          {/* Background faded heading */}
          <h2
            className="absolute top-0 left-0 text-6xl sm:text-5xl tracking-wider opacity-15 select-none "
            style={{ color: "#650061", fontFamily: "Orbitron, sans-serif" }}
          >
            Why Lanamai?
          </h2>

          {/* Foreground heading */}
          <h2
            className="relative text-3xl sm:text-4xl tracking-tight z-10 mb-6 mt-6 text-center"
            style={{ color: "#650061", fontFamily: "Orbitron, sans-serif" }}
          >
            Why Lanamai?
          </h2>

          <h3 className="text-gray-800 font-medium text-lg mb-10 text-center "
          style={{  fontFamily: "roboto, sans-serif" }}>
            Designed for the Modern Indian Home
          </h3>

          <p className="text-gray-600 font-medium leading-relaxed text-justify text-lg max-w-xl mx-auto px-16 "
          style={{  fontFamily: "roboto" }}>
            Our products are designed with one clear purpose—to deliver a seamless
            experience, without interruptions or complications. Every feature is
            thoughtfully crafted to integrate effortlessly into your daily routine.
          </p>
        </div>
        </div>
        </section>
     <section className="pt-4 xs:pt-16 sm:pt-20 md:pt-13 lg:pt-28 relative">
      {/* Image Section */}
      <div className="w-full mt-8">
        <Image
          src="/images/from-visiontoreality.png"
          alt="From Vision to Reality"
          width={1920}      // Next.js optimization ke liye
          height={786}      // Next.js optimization ke liye
          className="w-full h-auto object-cover"
          style={{ backgroundColor: "#FFFFFF" }}
        />
      </div>
    </section>
    <section className="px-4 xs:px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-6 sm:pb-8 md:pb-10 lg:pb-12 bg-white relative">
      <div className="flex justify-center mt-4 w-full px-4">
        <Image
          src="/images/ready-to-experience.png"
          alt="Ready to Experience"
          width={1310}
          height={786}
          className="mx-auto"
          style={{ backgroundColor: "#FFFFFF" }}
        />
      </div>
    </section>
      <Footer />
    </div>
  );
}