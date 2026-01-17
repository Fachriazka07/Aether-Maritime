import { Suspense } from "react";
import { Header, Footer } from "@/components/layout";
import { Hero } from "@/components/sections/Hero";
import { StatsSection } from "@/components/home/StatsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrustedPartnerSection } from "@/components/home/TrustedPartnerSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        {/* ==================== HERO SECTION ==================== */}
        <Hero />

        {/* ==================== STATS SECTION ==================== */}
        <StatsSection />

        {/* ==================== SERVICES SECTION ==================== */}
        <ServicesSection />

        {/* ==================== TRUSTED PARTNER (ABOUT) ==================== */}
        <TrustedPartnerSection />

        {/* ==================== TESTIMONIALS ==================== */}
        <TestimonialsSection />

        {/* ==================== CTA SECTION ==================== */}
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
