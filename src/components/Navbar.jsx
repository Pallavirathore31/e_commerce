"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (href) => ({
    color: "#30102F",
    textDecoration: "none",
    paddingBottom: "4px",
    borderBottom:
      pathname === href ? "3px solid #650061" : "3px solid transparent",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "#E3DCE3",
        borderBottom: "1px solid #eee",
      }}
    >
      <nav
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 16px",
        }}
      >
        <Link
          href="/"
          style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
        >
          <Image
            src="/images/logo.png"
            alt="Lanamai logo"
            width={150}
            height={20}
            priority
          />
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 25 }}>
          <Link href="/about" style={linkStyle("/about")}>
            About Us
          </Link>
          <Link href="/product" style={linkStyle("/product")}>
            Products
          </Link>
          <Link href="/partnerwithus" style={linkStyle("/partnerwithus")}>
            Partner with Us
          </Link>
          <Link href="/contact" style={linkStyle("/contact")}>
            Contact Us
          </Link>
        </div>
      </nav>
    </header>
  );
}
