import { ArchitectureSection } from "@/app/_components/marketing/architecture-section";
import { CaseStudyCarousel } from "@/app/_components/marketing/case-study-carousel";
import { FaqSection } from "@/app/_components/marketing/faq-section";
import { FeaturesSection } from "@/app/_components/marketing/features-section";
import { FinalCta } from "@/app/_components/marketing/final-cta";
import { HeroSection } from "@/app/_components/marketing/hero-section";
import { StatsSection } from "@/app/_components/marketing/stats-section";
import { StepsSection } from "@/app/_components/marketing/steps-section";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <StepsSection />
      <FeaturesSection />
      <StatsSection />
      <CaseStudyCarousel />
      <ArchitectureSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
