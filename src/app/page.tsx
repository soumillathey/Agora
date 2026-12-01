import { Header } from "@/components/landing/Header";
import { ContactCTA } from "@/components/landing/ContactCTA";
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
      <main id="main-content" className="flex flex-col bg-white text-[#1c241f]">
        <Hero />
        <BeforeAfter />
        <AuditProof />
        <GetStarted />
        <Features />
        <ContactCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
