"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/app-store";
import { LandingHeader } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { WhyChooseUs } from "@/components/landing/why-choose-us";
import { ArchitectureSection } from "@/components/landing/architecture-section";
import { CTASection } from "@/components/landing/cta-section";
import { LandingFooter } from "@/components/landing/footer";
import { ArchitectureModal } from "@/components/shared/architecture-modal";
import { getMockSocket } from "@/lib/socket-simulation";

export default function Home() {
  const { theme } = useAppStore();

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch (e) {}
    } else {
      root.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch (e) {}
    }
  }, [theme]);

  // Start socket simulation on mount
  useEffect(() => {
    const socket = getMockSocket();
    socket.startPositionUpdates();
    socket.startMetricsUpdates();

    return () => {
      // Don't destroy on unmount since other pages use it
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <LandingHeader />
      <HeroSection />
      <FeaturesSection />
      <WhyChooseUs />
      <ArchitectureSection />
      <CTASection />
      <LandingFooter />
      <ArchitectureModal />
    </div>
  );
}
