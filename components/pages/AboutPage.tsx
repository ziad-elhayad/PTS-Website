"use client";

import { SectionReveal } from "@/components/animations/SectionReveal";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { PageTransition } from "@/components/animations/PageTransition";

const hero =
  "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=2000&q=80";

export function AboutPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden border-b border-pts-line">
        <div className="relative h-[min(70vh,720px)] w-full">
          <ParallaxImage
            src={hero}
            alt="Cinematic city horizon"
            className="h-[min(70vh,720px)]"
            intensity={10}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pts-bg via-pts-bg/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1400px] px-6 pb-16 sm:px-10">
            <p className="lux-heading text-[0.62rem] text-pts-gold-2">About</p>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl tracking-[0.12em] text-pts-parchment sm:text-5xl">
              A composed presence across capitals
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-20 sm:px-10 sm:py-28">
        <SectionReveal>
          <div data-reveal>
            <AnimatedText
              text="PTS is a luxury corporate hospitality partner for international enterprises, discreet family offices, and public-facing leadership teams."
              className="text-lg leading-relaxed text-pts-muted sm:text-xl"
            />
          </div>
          <div data-reveal className="mt-12 grid gap-10 text-sm leading-relaxed text-pts-muted sm:grid-cols-2 sm:text-base">
            <p>
              Our philosophy is simple: orchestrate the invisible infrastructure of elite travel—timing,
              tone, access—so your principals remain focused on decisions that matter.
            </p>
            <p>
              With a strategic emphasis on Saudi Arabia and Jeddah, we pair regional fluency with global
              standards: partners vetted over years, protocols stress-tested, and experiences authored as
              editorial narratives rather than checklists.
            </p>
          </div>
        </SectionReveal>
      </section>

      <section className="border-t border-pts-line bg-pts-black/30 py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-2">
          <SectionReveal>
            <div data-reveal>
              <h2 className="font-heading text-3xl tracking-[0.14em] text-pts-parchment">Partnerships</h2>
              <p className="mt-6 text-sm leading-relaxed text-pts-muted sm:text-base">
                We maintain a tight constellation of aviation, hospitality, security, and production partners.
                Engagements are introduced selectively—continuity is more valuable than volume.
              </p>
            </div>
            <ul data-reveal className="mt-10 space-y-4 text-sm text-pts-muted">
              <li className="border-b border-pts-line pb-4">International hotel portfolios</li>
              <li className="border-b border-pts-line pb-4">Private aviation desks</li>
              <li className="border-b border-pts-line pb-4">Cultural institutions & ateliers</li>
              <li className="border-b border-pts-line pb-4">Destination management bureaus</li>
            </ul>
          </SectionReveal>
          <div className="relative min-h-[420px] overflow-hidden border border-pts-line">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1505761671935-60b3a742bccd?auto=format&fit=crop&w=1600&q=80"
              alt="Jeddah waterfront mood"
              className="min-h-[420px]"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
