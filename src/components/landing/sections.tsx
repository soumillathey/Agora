import React from "react";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  CloudUpload,
  Cpu,
  KeyRound,
  Plug,
  Radio,
  ScanLine,
  ShieldCheck,
  Truck,
  WifiOff,
  Wrench,
  XCircle,
  Zap,
} from "lucide-react";
import { MestoLogo } from "@/components/brand/MestoLogo";
import { WeighbridgeAnimation } from "@/components/hero/WeighbridgeAnimation";
import { AuditSlipViewer } from "@/components/audit/AuditSlipViewer";
import { Reveal } from "./Reveal";
import {
  Badge,
  ButtonLink,
  Card,
  CardShell,
  Container,
  DisplayCard,
  Section,
  SectionHeading,
  SectionSubtitle,
  cn,
} from "./ui";

/* ================================================================== */
/* Hero                                                                */
/* ================================================================== */

export function Hero() {
  const words = ["Every", "weighment."];
  const words2 = ["Verified", "at", "the", "edge."];
  let i = 0;

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-20">
      {/* soft green glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[900px] bg-[radial-gradient(closest-side,rgba(74,103,65,0.10),transparent)]"
      />
      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:px-8">
        {/* Copy column */}
        <div className="text-center lg:text-left">
          <Reveal immediate className="mb-6 flex justify-center lg:justify-start">
            <a href="#proof" className="rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741]">
              <Badge tone="green">New: 5-frame audit proof on every slip →</Badge>
            </a>
          </Reveal>

          <h1 className="text-[38px] font-semibold leading-[1.08] tracking-tight text-[#1c241f] sm:text-6xl lg:text-[48px] xl:text-[58px]">
            <span className="block">
              {words.map((w, idx) => (
                <React.Fragment key={w}>
                  {idx > 0 && " "}
                  <Reveal immediate delay={0.08 * i++} className="inline-block">
                    {w}
                  </Reveal>
                </React.Fragment>
              ))}
            </span>
            <span className="block">
              {words2.map((w, idx) => (
                <React.Fragment key={w}>
                  {idx > 0 && " "}
                  <Reveal immediate delay={0.08 * i++} className="inline-block">
                    {w === "Verified" ? <em className="font-semibold text-[#4A6741]">{w}</em> : w}
                  </Reveal>
                </React.Fragment>
              ))}
            </span>
          </h1>

          <Reveal immediate delay={0.55}>
            <p className="mx-auto mt-6 max-w-[560px] text-lg leading-relaxed text-[#7a837d] text-pretty lg:mx-0">
              Mesto runs your weighbridge without an operator. Dual-angle ANPR reads the plate, load cells settle in under a
              second, and every slip lands in your ERP with photo proof.
            </p>
          </Reveal>

          <Reveal immediate delay={0.7} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <ButtonLink href="#contact" size="lg">
              Book a demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#how-it-works" size="lg" variant="secondary">
              See how it works
            </ButtonLink>
          </Reveal>

          <Reveal immediate delay={0.8} className="mt-4 flex items-center justify-center gap-2 text-sm text-[#9aa29d] lg:justify-start">
            <CheckCircle2 className="h-4 w-4 text-[#4A6741]" aria-hidden="true" />
            Retrofits existing load cells in 48 hours
          </Reveal>
        </div>

        {/* Product stage */}
        <Reveal immediate delay={0.4} className="min-w-0">
          <CardShell padding="sm" rounded="md" className="shadow-[0_20px_60px_-30px_rgba(28,36,31,0.25)]">
            <WeighbridgeAnimation />
          </CardShell>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Before / After                                                      */
/* ================================================================== */

const BEFORE = [
  { t: "Operator types the plate by hand", s: "Typos and swapped trucks" },
  { t: "3–5 minutes per weighment", s: "Queues back up at the gate" },
  { t: "Paper slip, rubber stamp", s: "No proof of what was on the deck" },
  { t: "Re-keyed into ERP at day end", s: "Numbers drift, disputes follow" },
];

const AFTER = [
  { t: "ANPR reads front and rear plates", s: "Matched to the PO automatically" },
  { t: "About 10 seconds per truck", s: "Boom barrier opens on a stable reading" },
  { t: "Slip with 5 synced photos", s: "Plate, driver, cargo and display" },
  { t: "Pushed to ERP instantly", s: "Signed with a SHA-256 hash" },
];

export function BeforeAfter() {
  return (
    <Section id="how-it-works" label="Manual versus Mesto">
      <SectionHeading>
        No operator at the window.
        <br className="hidden sm:block" /> No arguments about the weight.
      </SectionHeading>
      <SectionSubtitle>
        Manual weighbridges leak money in typos, waiting trucks and missing paperwork. Mesto takes the human step out of the loop.
      </SectionSubtitle>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Reveal>
          <CompareCard tone="before" title="Manual weighbridge" items={BEFORE} />
        </Reveal>
        <Reveal delay={0.15}>
          <CompareCard tone="after" title="With Mesto" items={AFTER} />
        </Reveal>
      </div>
    </Section>
  );
}

function CompareCard({
  tone,
  title,
  items,
}: {
  tone: "before" | "after";
  title: string;
  items: { t: string; s: string }[];
}) {
  const after = tone === "after";
  return (
    <CardShell rounded="md" className="h-full">
      <div className="mb-4 flex items-center justify-between px-2 pt-1">
        <span className="text-[15px] font-semibold text-[#1c241f]">{title}</span>
        <Badge tone={after ? "green" : "red"} size="sm">
          {after ? "AUTOMATED" : "TODAY"}
        </Badge>
      </div>
      <div className="flex flex-col gap-2.5">
        {items.map((it) => (
          <Card key={it.t} className={cn("flex-row items-start gap-3 p-4", !after && "opacity-80")}>
            {after ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4A6741]" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#d4515b]" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-semibold text-[#1c241f]">{it.t}</p>
              <p className="mt-0.5 text-sm text-[#8a928d]">{it.s}</p>
            </div>
          </Card>
        ))}
      </div>
    </CardShell>
  );
}

/* ================================================================== */
/* Audit proof                                                         */
/* ================================================================== */

export function AuditProof() {
  return (
    <Section id="proof" label="Audit proof">
      <SectionHeading>Every kilogram backed by five photos</SectionHeading>
      <SectionSubtitle>
        Open a real weighment. Flip through the synced camera frames, check axle placement and verify the ledger hash.
      </SectionSubtitle>
      <Reveal className="mt-10">
        <CardShell>
          <Card rounded="lg" className="p-4 sm:p-6">
            <AuditSlipViewer />
          </Card>
        </CardShell>
      </Reveal>
    </Section>
  );
}

/* ================================================================== */
/* Get started in 48 hours                                             */
/* ================================================================== */

export function GetStarted() {
  return (
    <Section label="Deployment steps">
      <SectionHeading>Live on your weighbridge in 48 hours</SectionHeading>
      <SectionSubtitle>A non-intrusive retrofit. Your existing platform, load cells and indicator stay in place.</SectionSubtitle>

      <CardShell className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
        <Reveal className="h-full">
          <DisplayCard
            eyebrow={<Badge tone="gray" size="sm" icon={<Wrench className="h-3 w-3" />}>STEP 1</Badge>}
            title="We survey and fit the hardware"
            description="Two ANPR cameras, a DIN-rail edge gateway and a boom barrier, wired to your current indicator."
            center
          >
            <div className="flex gap-4">
              {[Camera, Cpu, Truck].map((Icon, idx) => (
                <CardShell key={idx} padding="xs" rounded="full">
                  <Card rounded="full" className="h-16 w-16 items-center justify-center">
                    <Icon className="h-7 w-7 text-[#4A6741]" aria-hidden="true" />
                  </Card>
                </CardShell>
              ))}
            </div>
          </DisplayCard>
        </Reveal>

        <Reveal delay={0.15} className="h-full">
          <DisplayCard
            eyebrow={<Badge tone="gray" size="sm" icon={<Plug className="h-3 w-3" />}>STEP 2</Badge>}
            title="Calibrate and connect your ERP"
            description="Legal-for-trade calibration, then we map slips to your POs, vendors and materials."
            center
          >
            <div className="flex max-w-[300px] flex-wrap justify-center gap-2">
              <Badge tone="green" icon={<ScanLine className="h-3 w-3" />}>Plate read</Badge>
              <Badge tone="blue" icon={<Zap className="h-3 w-3" />}>Load stable</Badge>
              <Badge tone="amber" icon={<Camera className="h-3 w-3" />}>5 frames</Badge>
              <Badge tone="purple" icon={<KeyRound className="h-3 w-3" />}>Hash signed</Badge>
              <Badge tone="cyan" icon={<CloudUpload className="h-3 w-3" />}>ERP synced</Badge>
              <Badge tone="red" icon={<ShieldCheck className="h-3 w-3" />}>Fraud flag</Badge>
            </div>
          </DisplayCard>
        </Reveal>

        <Reveal delay={0.3} className="h-full">
          <DisplayCard
            eyebrow={<Badge tone="gray" size="sm" icon={<Radio className="h-3 w-3" />}>STEP 3</Badge>}
            title="Trucks weigh themselves"
            description="Drivers roll on, the barrier lifts on a stable reading and the slip prints itself."
          >
            <div className="w-full px-6 pt-6">
              <div className="rounded-t-[14px] border border-b-0 border-[#ececec] bg-white p-4 text-left shadow-[0_3px_13px_rgba(150,150,150,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1c241f]">Slip #20481</span>
                  <Badge tone="green" size="sm">SYNCED</Badge>
                </div>
                <dl className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                  {[
                    ["Gross", "32,440"],
                    ["Tare", "6,700"],
                    ["Net", "25,740"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[#9aa29d]">{k}</dt>
                      <dd className="font-mono font-semibold tabular-nums text-[#1c241f]">{v} kg</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </DisplayCard>
        </Reveal>
      </CardShell>
    </Section>
  );
}

/* ================================================================== */
/* Features                                                            */
/* ================================================================== */

export function Features() {
  return (
    <Section id="features" label="Features">
      <SectionHeading>Built for how a yard actually runs</SectionHeading>
      <SectionSubtitle>Dust, rain, patchy internet and trucks that try their luck. Mesto is designed for all of it.</SectionSubtitle>

      <CardShell className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
        <Reveal className="h-full">
          <DisplayCard
            eyebrow={<IconChip icon={WifiOff} />}
            title="Keeps weighing when the internet drops"
            description="The edge gateway stores 100,000+ slips offline and syncs the moment the link is back."
            center
          >
            <div className="w-full max-w-[260px] space-y-2">
              {[
                ["Link down", "red", "Caching locally"],
                ["Slips queued", "amber", "1,284"],
                ["Link restored", "green", "Synced"],
              ].map(([k, tone, v]) => (
                <div key={k} className="flex items-center justify-between rounded-[12px] border border-[#ececec] bg-white px-3 py-2 text-xs">
                  <span className="text-[#5f6863]">{k}</span>
                  <Badge tone={tone as "red" | "amber" | "green"} size="sm">{v}</Badge>
                </div>
              ))}
            </div>
          </DisplayCard>
        </Reveal>

        <Reveal delay={0.15} className="h-full">
          <DisplayCard
            eyebrow={<IconChip icon={ShieldCheck} />}
            title="Catches the usual tricks"
            description="Plate swaps, partial axles on the deck and re-weighs are flagged before the slip is issued."
            center
          >
            <div className="grid w-full max-w-[260px] grid-cols-5 gap-1.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-[8px] border bg-white",
                    idx === 3 ? "border-[#f6d0d3] bg-[#fff5f5]" : "border-[#ececec]",
                  )}
                >
                  <Camera className={cn("h-4 w-4", idx === 3 ? "text-[#d4515b]" : "text-[#9aa29d]")} aria-hidden="true" />
                </div>
              ))}
              <div className="col-span-5 mt-2 flex justify-center">
                <Badge tone="red" size="sm">AXLE OFF DECK · FRAME 4</Badge>
              </div>
            </div>
          </DisplayCard>
        </Reveal>

        <Reveal delay={0.3} className="h-full">
          <DisplayCard
            eyebrow={<IconChip icon={Clock} />}
            title="See every site from one dashboard"
            description="Live throughput, idle time and calibration health across all your weighbridges."
            center
          >
            <div className="flex h-28 w-full max-w-[260px] items-end gap-1.5">
              {[38, 52, 44, 70, 62, 86, 74, 92, 68, 80].map((h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={cn("flex-1 rounded-t-[4px]", idx === 7 ? "bg-[#4A6741]" : "bg-[#d9eadf]")}
                />
              ))}
            </div>
          </DisplayCard>
        </Reveal>
      </CardShell>
    </Section>
  );
}

function IconChip({ icon: Icon }: { icon: React.ComponentType<{ className?: string }> }) {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#cfe6d4] bg-gradient-to-b from-[#f3faf4] to-[#e6f4e9]">
      <Icon className="h-[18px] w-[18px] text-[#4A6741]" />
    </span>
  );
}

/* ================================================================== */
/* FAQ                                                                 */
/* ================================================================== */

const FAQS = [
  {
    q: "Do we need to replace our existing weighbridge?",
    a: "No. Mesto retrofits your current platform, load cells and indicator. We add cameras, an edge gateway and a barrier, usually in two days with the bridge back in service between steps.",
  },
  {
    q: "Which load cells and indicators are supported?",
    a: "All major manufacturers, including Avery, Mettler Toledo and Rice Lake. If your indicator has a serial or Ethernet output, we can read it.",
  },
  {
    q: "What happens if our internet goes down?",
    a: "Weighing carries on. The gateway caches more than 100,000 slips locally and syncs them in order once the connection returns.",
  },
  {
    q: "Which ERPs can Mesto push slips into?",
    a: "SAP S/4HANA, Oracle NetSuite and Microsoft Dynamics out of the box. Other systems connect through our REST API or a scheduled CSV export.",
  },
  {
    q: "How does Mesto stop weighment fraud?",
    a: "Every slip is tied to five synced photos and the plate read from both ends of the truck. Axle position is checked against the deck, and each record is hashed so it can't be edited after the fact.",
  },
  {
    q: "Is there a software licence fee?",
    a: "No per-site software licence. Talk to us about the pilot and hardware pricing for your sites.",
  },
];

export function FAQ() {
  return (
    <Section id="faq" label="Frequently asked questions">
      <SectionHeading>Frequently asked questions</SectionHeading>
      <div className="mx-auto mt-10 max-w-3xl text-left">
        {FAQS.map((f) => (
          <details key={f.q} className="group border-b border-[#efefef] py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[6px] text-[16px] font-semibold text-[#1c241f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741]">
              {f.q}
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ececec] text-lg leading-none text-[#7a837d] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 pr-10 text-[15px] leading-relaxed text-[#7a837d]">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/* ================================================================== */
/* Footer                                                              */
/* ================================================================== */

export function Footer() {
  const cols = [
    { title: "Product", links: [["How it works", "#how-it-works"], ["Audit proof", "#proof"], ["Features", "#features"]] },
    { title: "Support", links: [["FAQ", "#faq"]] },
    { title: "Company", links: [["Book a demo", "#contact"], ["Talk to sales", "#contact"]] },
  ];
  return (
    <footer className="border-t border-[#f1f1f1] bg-white">
      <Container className="grid grid-cols-2 gap-10 py-14 md:grid-cols-5">
        <div className="col-span-2">
          <MestoLogo className="h-6 w-auto" wordmarkClassName="text-xl text-[#1c241f]" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#7a837d]">
            Unmanned weighbridge automation. Edge computing, dual ANPR and cloud telemetry for industrial sites.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-xs text-[#9aa29d]">
            <span className="h-2 w-2 rounded-full bg-[#4A6741]" aria-hidden="true" />
            All systems operational
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold text-[#1c241f]">{c.title}</h3>
            <ul className="mt-4 space-y-3">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-[#7a837d] transition-colors hover:text-[#1c241f]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col items-center justify-between gap-2 border-t border-[#f4f4f4] py-6 text-xs text-[#9aa29d] sm:flex-row">
        <span>© 2026 Mesto Automations. All rights reserved.</span>
        <span>Unmanned weighbridge systems</span>
      </Container>
    </footer>
  );
}

