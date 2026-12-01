import { Header } from "@/components/landing/Header";
import { ContactCTA } from "@/components/landing/ContactCTA";
import { BrushDivider } from "@/components/landing/ui";
import {
  AuditProof,
  BeforeAfter,
  FAQ,
  Features,
  Footer,
  GetStarted,
  Hero,
} from "@/components/landing/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex flex-col text-[#1E1D1B]">
        <Hero />
        <BrushDivider id="sumi-after-hero" shape="sweep" />
        <BeforeAfter />
        <AuditProof />
        <BrushDivider id="sumi-after-proof" shape="arc" flip />
        <GetStarted />
        <Features />
        <BrushDivider id="sumi-before-cta" shape="sweep" flip />
        <ContactCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
