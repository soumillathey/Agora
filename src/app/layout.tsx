import type { Metadata } from "next";
import { Manrope, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

// Used only for the few kanji accents (計量, 一二三, 風袋/総重量/正味)
const mincho = Shippori_Mincho({
  weight: ["600", "800"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-mincho",
});

export const metadata: Metadata = {
  title: "MESTO | Intelligent Automated Weighbridge Systems",
  description:
    "Industrial edge automation, synchronized dual-angle ANPR, and cloud telemetry for modern unmanned weighbridges. Built with mathematical restraint and sub-second edge arbitration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${mincho.variable} h-full scroll-smooth`}>
      <head>
        <meta name="theme-color" content="#ECE9E0" />
      </head>
      <body className="min-h-full flex flex-col washi bg-[#ECE9E0] text-[#1E1D1B] font-sans selection:bg-[#D6DCC0] selection:text-[#1E1D1B]">
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#1f2e25] text-[#f6f8f3] rounded-[8px] text-sm font-mono"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
