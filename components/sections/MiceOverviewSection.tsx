"use client";

import Link from "next/link";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { t } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

const services = [
  {
    title: "Meetings",
    description:
      "Board-level intimacy with flawless logistics, privacy, and timing calibrated to executive rhythm.",
  },
  {
    title: "Incentives",
    description:
      "Reward programs that feel cinematic—destination pacing, sensory detail, and discreet recognition.",
  },
  {
    title: "Conferences",
    description:
      "Large-scale orchestration with a boutique touch: flow, hospitality suites, and VIP corridors.",
  },
  {
    title: "Exhibitions",
    description:
      "Presence that commands attention—premium build, concierge staffing, and seamless guest journeys.",
  },
  {
    title: "Executive Coordination",
    description:
      "Invisible choreography across airports, motorcades, security, and calendar-critical transitions.",
  },
  {
    title: "Destination Management",
    description:
      "Local mastery with international standards—Jeddah to global capitals, composed as one narrative.",
  },
] as const;

export function MiceOverviewSection() {
  const { locale } = useLocale();

  return (
    <section className="border-t border-pts-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionReveal>
          <div data-reveal className="max-w-3xl">
            <p className="lux-heading text-[0.6rem] text-pts-gold">MICE</p>
            <h2 className="mt-6 font-heading text-3xl tracking-[0.14em] text-pts-parchment sm:text-4xl">
              {t(locale, "mice.title")}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-pts-muted sm:text-base">
              {t(locale, "mice.sub")}
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((item) => (
              <div key={item.title} data-reveal>
                <PremiumCard
                  kicker="Corporate"
                  title={item.title}
                  description={item.description}
                  footer={
                    <Link
                      href="/mice"
                      className="lux-heading text-[0.58rem] text-pts-gold-2 transition hover:text-pts-parchment"
                    >
                      View MICE Services
                    </Link>
                  }
                />
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
