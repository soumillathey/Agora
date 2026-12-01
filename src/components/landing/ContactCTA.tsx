"use client";

import React, { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Container, Hanko } from "./ui";

/** Closing banner with the pilot-request form. */
export function ContactCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("submitting");
    // TODO: wire to a real endpoint (CRM / email). Simulated for now.
    setTimeout(() => setStatus("success"), 600);
  };

  return (
    <section id="contact" aria-label="Book a Demo" className="scroll-mt-20 py-12 md:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[18px] border border-[#4A6741]/20 bg-[#DCE1C8] px-6 py-14 text-center md:rounded-[22px] md:py-20">
          {/* Seigaiha waves, fading toward the centre so the form stays clean */}
          <div
            aria-hidden="true"
            className="seigaiha pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_80%)]"
          />
          <Hanko chars="計量" label="Mesto weighing seal" className="absolute right-5 top-5 md:right-8 md:top-8" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-[28px] font-semibold leading-[1.15] tracking-tight text-[#1E1D1B] text-balance md:text-[42px]">
              Run your weighbridge without an operator.
              <br className="hidden sm:block" /> Start with a 48-hour pilot.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#5A5751] md:text-lg">
              Tell us where your site is. We&apos;ll come back within 24 hours with a pilot plan and calibration specs.
            </p>

            {status === "success" ? (
              <div role="status" className="mx-auto mt-8 flex max-w-md flex-col items-center gap-2 rounded-[16px] border border-[#4A6741]/25 bg-[#F5F3EC] p-5">
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#4A6741]">
                  <Check className="h-5 w-5" aria-hidden="true" /> Request received
                </span>
                <p className="text-sm text-[#5A5751]">
                  We&apos;ll be in touch at <strong className="text-[#1E1D1B]">{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEmail("");
                    setStatus("idle");
                  }}
                  className="mt-1 text-xs text-[#6B6862] underline hover:text-[#1E1D1B]"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <label htmlFor="work-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="work-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  spellCheck={false}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com…"
                  autoComplete="email"
                  className="min-h-[48px] flex-1 rounded-[8px] border border-[#CBC6B9] bg-[#F5F3EC] px-4 text-[15px] text-[#1E1D1B] placeholder:text-[#9A968E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741]"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[#4A6741] px-6 text-[15px] font-semibold text-[#F5F3EC] transition-colors hover:bg-[#3E5736] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741] focus-visible:ring-offset-2"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    "Book a Demo"
                  )}
                </button>
              </form>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#5A5751]">
              <span>✓ OIML R76 legal metrology</span>
              <span>✓ No software licence fee</span>
              <span>✓ 2-day retrofit</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
