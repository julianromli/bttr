import { createFileRoute } from "@tanstack/react-router";

import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { LogoBar } from "@/components/landing/logo-bar";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <LogoBar />
      <FeaturesSection />
    </div>
  );
}
