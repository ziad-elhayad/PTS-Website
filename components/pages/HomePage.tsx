"use client";

import { CinematicHero } from "@/components/sections/CinematicHero";
import { BrandIntroSection } from "@/components/sections/BrandIntroSection";
import { MiceOverviewSection } from "@/components/sections/MiceOverviewSection";
import { VipOverviewSection } from "@/components/sections/VipOverviewSection";
import { ExperiencesPreviewSection } from "@/components/sections/ExperiencesPreviewSection";
import { LuxuryCtaSection } from "@/components/sections/LuxuryCtaSection";

export function HomePage() {
  return (
    <div className="bg-pts-bg">
      <CinematicHero />
      <BrandIntroSection />
      <MiceOverviewSection />
      <VipOverviewSection />
      <ExperiencesPreviewSection />
      <LuxuryCtaSection />
    </div>
  );
}
