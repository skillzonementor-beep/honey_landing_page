import { ContactSection } from "@/components/ContactSection";
import { CredentialsBand } from "@/components/CredentialsBand";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { PuritySection } from "@/components/PuritySection";
import { SolutionsSection } from "@/components/SolutionsSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <Navbar />
      <main>
        <HeroSection />
        <CredentialsBand />
        <PuritySection />
        <ProcessSection />
        <SolutionsSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}
