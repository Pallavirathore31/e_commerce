import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="text-white relative min-h-[200px] sm:min-h-[220px] md:min-h-[260px] lg:min-h-[300px] xl:min-h-[340px]"
      style={{ background: "linear-gradient(135deg, #271026, #650061)" }}
    >
      {/* Spotlight Effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
        <div className="w-24 h-[60px] sm:w-28 sm:h-[70px] lg:w-32 lg:h-[88px] bg-white rounded-full blur-3xl opacity-20"></div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 flex flex-wrap items-center justify-between gap-6 sm:gap-10 lg:gap-[95px] relative z-10">
        {/* Logo Section */}
        <div
          className="flex items-center justify-center sm:justify-center ml-0 lg:ml-auto order-2 lg:order-none bg-no-repeat bg-center w-[240px] h-[160px] sm:w-[300px] sm:h-[200px] lg:w-[381.5px] lg:h-[239px] lg:bg-[length:381.5px_239px] bg-[length:220px_150px]"
          style={{
            backgroundImage: "url('/images/Vector-265.png')",
          }}
        >
          <Image
            src="/images/footer-logo.png"
            alt="Lanamai Logo"
            width={180}
            height={80}
          />
        </div>

        {/* Background image (decorative) */}
        <div
          className="absolute z-0 pointer-events-none 
                      top-1/2 left-1/2 
                      transform -translate-x-1/2 -translate-y-1/2 -mt-23 bg-no-repeat bg-center bg-cover w-[180px] h-[130px] sm:w-[220px] sm:h-[160px] lg:w-[250px] lg:h-[180px]"
          style={{
            backgroundImage: "url('/images/light-bg.png')",
          }}
          aria-hidden="true"
        />

        {/* Links Section */}
        <div className="flex flex-wrap items-start justify-center gap-14 lg:gap-[50px] flex-1 relative order-1 lg:order-none">
          <div className="relative w-full">
            {/* Content row */}
            <div className="relative z-10 w-full flex flex-wrap lg:flex-nowrap items-start justify-start gap-[24px] sm:gap-[32px] lg:gap-[60px] overflow-x-auto">
              {/* Product */}
              <div className="flex flex-col items-start">
                <h2 className="font-semibold mb-3">Product</h2>
                <ul className="space-y-2 text-[12px] font-roboto font-light text-left">
                  <li>
                    <a href="/" className="hover:underline">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/about" className="hover:underline">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="/product" className="hover:underline">
                      Product
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div className="flex gap-[10px] lg:gap-[60px] ml-0 lg:ml-20">
                <div className="flex flex-col items-start">
                  <h2 className="font-semibold mb-3">Support</h2>
                  <ul className="space-y-2 text-[12px] font-roboto font-light text-left">
                    <li>
                      <a href="/partnerwithus" className="hover:underline">
                        Partner With Us
                      </a>
                    </li>
                    <li>
                      <a href="/contact" className="hover:underline">
                        Help Center
                      </a>
                    </li>
                    <li>
                      <a href="/contact" className="hover:underline">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Legal */}
              <div className="flex gap-[10px] lg:gap-[60px] ml-0 lg:ml-20">
                <div className="flex flex-col items-start">
                  <h2 className="font-semibold mb-3">Legal</h2>
                  <ul className="space-y-2 text-[12px] font-roboto font-light text-left">
                    <li>
                      <a href="#" className="hover:underline">
                        Privacy
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:underline">
                        Terms
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:underline">
                        Security
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Get In Touch */}
              <div className="flex gap-[10px] lg:gap-[60px] ml-0 lg:ml-20">
                <div className="flex flex-col items-start font-light">
                  <h2 className="font-semibold mb-3">Get In Touch</h2>

                  {/* Social Icons */}
                  <div className="flex space-x-4 text-lg mb-4">
                    <a href="#" aria-label="Facebook">
                      <FaFacebookF className="h-5 w-5 text-blue-500 hover:text-blue-400" />
                    </a>
                    <a href="#" aria-label="Instagram">
                      <FaInstagram className="h-5 w-5 text-pink-500 hover:text-pink-400" />
                    </a>
                    <a href="#" aria-label="WhatsApp">
                      <FaTimes className="h-5 w-5 text-gray-800 hover:text-gray-800" />
                    </a>
                    <a
                      href="https://wa.me/9100000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                    >
                      <FaWhatsapp className="h-5 w-5 text-green-500 hover:text-green-400" />
                    </a>
                  </div>

                  {/* Contact Info */}
                  <p className="text-[12px]">
                    <a href="tel:+9100000000" className="hover:underline">
                      +91 0000000000
                    </a>
                  </p>

                  <p className="text-[12px]">
                    <a href="mailto:Info@xyz.in" className="hover:underline">
                      Info@xyz.in
                    </a>
                  </p>

                  {/* Address */}
                  <p className="text-[12px] mt-2 leading-relaxed max-w-[220px]">
                    xyz.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-600 py-4 -mt-10 text-center text-[12px] flex flex-col md:flex-row justify-between px-6">
        <p className="md:ml-[155px]">© 2025. All Rights Reserved.</p>
        <p className="mt-2 md:mt-0">Privacy Policy Terms And Conditions</p>
      </div>
    </footer>
  );
}
