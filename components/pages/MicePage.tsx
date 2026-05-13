"use client";

import { SectionReveal } from "@/components/animations/SectionReveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { PageTransition } from "@/components/animations/PageTransition";

const services: {
  title: string;
  description: string;
  image: string;
  alt: string;
}[] = [
  {
    title: "Meetings",
    description:
      "Precision agendas, acoustic comfort, and privacy architecture—so leadership conversations stay where they belong.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0fbf64?auto=format&fit=crop&w=1600&q=80",
    alt: "Executive meeting",
  },
  {
    title: "Incentives",
    description:
      "Programs that reward through immersion—pacing, surprise, and sensory detail choreographed as one arc.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    alt: "Incentive travel landscape",
  },
  {
    title: "Conferences",
    description:
      "Scale without noise: delegate flows, speaker sanctuaries, and hospitality suites that feel bespoke.",
    image:
      "https://images.unsplash.com/photo-1540575467063-27a04d7b431c?auto=format&fit=crop&w=1600&q=80",
    alt: "Conference hall",
  },
  {
    title: "Exhibitions",
    description:
      "Stand design, staffing, and guest journeys engineered for presence—measured in conversations, not footfall.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c54be3852f33?auto=format&fit=crop&w=1600&q=80",
    alt: "Exhibition space",
  },
  {
    title: "Executive coordination",
    description:
      "Motorcades, airside transitions, and calendar-critical choreography—handled as a single command channel.",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80",
    alt: "Executive arrival",
  },
  {
    title: "Destination management",
    description:
      "Local intelligence with international polish—Jeddah to global hubs, authored with continuity.",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
    alt: "Destination journey",
  },
];

export function MicePage() {
  return (
    <PageTransition>
      <section className="border-b border-pts-line px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1100px]">
          <p className="lux-heading text-[0.62rem] text-pts-gold">MICE</p>
          <h1 className="mt-6 font-heading text-4xl tracking-[0.12em] text-pts-parchment sm:text-5xl">
            Corporate programs with cinematic clarity
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-pts-muted sm:text-base">
            Each discipline below is led by senior producers—people who speak the language of boards, brands,
            and production timelines without losing the warmth of hospitality.
          </p>
        </div>
      </section>

      <div className="space-y-0">
        {services.map((item, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={item.title}
              className="border-b border-pts-line py-20 sm:py-28 odd:bg-transparent even:bg-pts-black/25"
            >
              <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20">
                <SectionReveal>
                  <div data-reveal className={reverse ? "lg:order-2" : ""}>
                    <p className="lux-heading text-[0.58rem] text-pts-gold">0{index + 1}</p>
                    <h2 className="mt-5 font-heading text-3xl tracking-[0.12em] text-pts-parchment">
                      {item.title}
                    </h2>
                    <p className="mt-6 text-sm leading-relaxed text-pts-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </SectionReveal>
                <div className={`relative min-h-[380px] overflow-hidden border border-pts-line ${reverse ? "lg:order-1" : ""}`}>
                  <ParallaxImage src={item.image} alt={item.alt} className="min-h-[380px]" />
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </PageTransition>
  );
}
