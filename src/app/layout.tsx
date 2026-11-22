import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GLUVOK | Intelligent Automated Weighbridge Systems",
  description:
    "Industrial edge automation, synchronized dual-angle ANPR, and cloud telemetry for modern unmanned weighbridges. Built with mathematical restraint and sub-second edge arbitration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <meta name="theme-color" content="#faf9f5" />
      </head>
      <body className="min-h-full flex flex-col bg-[#faf9f5] text-[#141413] font-sans selection:bg-[#ebdbbc] selection:text-[#141413]">
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#141413] text-[#faf9f5] rounded-[8px] text-sm font-mono"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
