"use client";

import { portfolio } from "@/data/portfolio";
import Image from "next/image";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">© 2026 {portfolio.name}. All Rights Reserved.</p>
        <div className="footer-logo" aria-hidden="true">
          <Image src="/logo.png" alt="" width={30} height={32} />
        </div>
        <button className="footer-top" onClick={scrollTop} aria-label="Back to top">
          ↑ Top
        </button>
      </div>
    </footer>
  );
}
