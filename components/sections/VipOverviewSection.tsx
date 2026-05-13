"use client";

import Link from "next/link";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { t } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

const pillars = [
  {
    title: "Executive lifestyle management",
    description:
      "Calendars, households, and travel ecosystems—handled with quiet precision and absolute discretion.",
  },
  {
    title: "Luxury reservations",
    description:
      "Tables, suites, and private rooms secured through relationships—not algorithms.",
  },
  {
    title: "Private transportation",
    description:
      "Chauffeured fleets, aviation coordination, and arrival choreography without friction.",
  },
  {
    title: "Exclusive access",
    description:
      "Behind-the-velvet moments: private viewings, closed venues, and curated introductions.",
  },
  {
    title: "High-profile event coordination",
    description:
      "From gala evenings to discreet receptions—guest experience as a signature.",
  },
  {
    title: "Tailored private experiences",
    description:
      "Desert horizons, coastal escapes, and urban sanctuaries—authored as one seamless arc.",
  },
] as const;

export function VipOverviewSection() {
  const { locale } = useLocale();

  return (
    <section className="border-t border-pts-line bg-pts-black/25 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionReveal>
          <div data-reveal className="max-w-3xl">
            <p className="lux-heading text-[0.6rem] text-pts-gold">VIP</p>
            <h2 className="mt-6 font-heading text-3xl tracking-[0.14em] text-pts-parchment sm:text-4xl">
              {t(locale, "vip.title")}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-pts-muted sm:text-base">
              {t(locale, "vip.sub")}
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pillars.map((item) => (
              <div key={item.title} data-reveal>
                <PremiumCard
                  kicker="Concierge"
                  title={item.title}
                  description={item.description}
                  footer={
                    <Link
                      href="/vip-concierge"
                      className="lux-heading text-[0.58rem] text-pts-gold-2 transition hover:text-pts-parchment"
                    >
                      Explore VIP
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
