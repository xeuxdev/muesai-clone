import { BenefitsSection } from "@/components/benefits";
import { FAQSection } from "@/components/faqs";
import { FeaturesSection } from "@/components/features";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { InfoTextSection } from "@/components/info-text";
import { Navbar } from "@/components/navbar";
import { PreviewSection } from "@/components/preview";
import { SecuritySection } from "@/components/security";
import { StepsSection } from "@/components/steps";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main
        className="relative w-full bg-[#010101]"
        style={{ height: "calc(100vh - 68px)" }}
      >
        <Image
          alt="Main Image"
          fetchPriority="high"
          decoding="async"
          className="object-cover w-full h-full opacity-[0.16]"
          style={{
            position: "absolute",
            height: "100%",
            width: "100%",
            inset: "0px",
            color: "transparent",
            aspectRatio: "1512 / 756",
          }}
          fill
          sizes="100vw"
          src="/images/mainNewHero.avif"
        />
        <HeroSection />
      </main>

      <div className="w-full px-6 sm:px-9 md:px-12 lg:px-18">
        <InfoTextSection />
        <FeaturesSection />
        <HowItWorks />
        <PreviewSection />
        <BenefitsSection />
      </div>
      <SecuritySection />
      <div className="w-full px-6 sm:px-9 md:px-12 lg:px-18 ">
        <StepsSection />
        <FAQSection />
        <Footer />
      </div>
    </div>
  );
}
