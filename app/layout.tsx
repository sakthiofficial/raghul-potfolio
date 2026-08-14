import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ragul Ruban Raj — Creative Visual Storyteller",
  description:
    "Motion designer, brand film director, and AI visual creator with 6+ years crafting cinematic experiences for leading real estate and advertising brands.",
  icons: {
    icon: "/brand/rrr-favicon.svg",
    shortcut: "/brand/rrr-favicon.svg",
    apple: "/brand/rrr-favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#06080c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${manrope.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
