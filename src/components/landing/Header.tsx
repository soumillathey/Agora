"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { MestoLogo } from "@/components/brand/MestoLogo";
import { ButtonLink, Container } from "./ui";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#proof", label: "Audit proof" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DAD6CB] bg-[#ECE9E0]/85 backdrop-blur-md">
      <Container wide className="flex h-16 items-center justify-between">
        <a href="#top" aria-label="Mesto home" className="rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741]">
          <MestoLogo className="h-6 w-auto" wordmarkClassName="text-xl text-[#1E1D1B]" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-[#4A4844] transition-colors hover:text-[#1E1D1B]">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href="#contact" variant="secondary">
              Talk to Sales
            </ButtonLink>
          </div>
          <ButtonLink href="#contact">Book a Demo</ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DAD6CB] text-[#1E1D1B] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-[#DAD6CB] bg-[#ECE9E0] md:hidden">
          <Container className="flex flex-col py-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium text-[#1E1D1B]"
              >
                {l.label}
              </a>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
