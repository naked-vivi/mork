import type { Metadata } from "next";
import { Suspense } from "react";
import { CaseStudyCarousel } from "@/app/_components/marketing/case-study-carousel";
import { FaqSection } from "@/app/_components/marketing/faq-section";
import { FeaturesSection } from "@/app/_components/marketing/features-section";
import { FinalCta } from "@/app/_components/marketing/final-cta";
import { HeroSection } from "@/app/_components/marketing/hero-section";
import { StatsSection } from "@/app/_components/marketing/stats-section";
import { StepsSection } from "@/app/_components/marketing/steps-section";
import { TestimonialsSection } from "@/app/_components/marketing/testimonials-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <StepsSection />
      <FeaturesSection />
      <StatsSection />
      <CaseStudyCarousel />
      <Suspense fallback={null}>
        <TestimonialsSection />
      </Suspense>
      <FaqSection />
      <FinalCta />
    </>
  );
}
