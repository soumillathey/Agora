import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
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
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth`}>
      <head>
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#1c241f] font-sans selection:bg-[#d7e5c4] selection:text-[#1f2e25]">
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
