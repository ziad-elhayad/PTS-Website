"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { PageTransition } from "@/components/animations/PageTransition";

const pillars = [
  {
    title: "Executive lifestyle management",
    body: "Households, calendars, and travel ecosystems—synchronized with discretion and long-term memory of preference.",
  },
  {
    title: "Luxury reservations",
    body: "Tables and suites secured through relationships; never left to chance or last-minute improvisation.",
  },
  {
    title: "Private transportation",
    body: "Chauffeured fleets, airside choreography, and routes chosen for time, privacy, and ease.",
  },
  {
    title: "Exclusive access",
    body: "Private viewings, closed venues, and introductions that respect both sides of the door.",
  },
  {
    title: "High-profile event coordination",
    body: "Guest experience as a signature—protocol, staffing, and atmosphere aligned to your narrative.",
  },
  {
    title: "Tailored private experiences",
    body: "Desert horizons, coastal sanctuaries, urban ateliers—composed as one seamless arc.",
  },
] as const;

export function VipConciergePage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden border-b border-pts-line px-6 py-24 sm:px-10 sm:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,143,100,0.18),transparent_55%)]" />
        <div className="relative mx-auto max-w-[1100px]">
          <p className="lux-heading text-[0.62rem] text-pts-gold">VIP Concierge</p>
          <h1 className="mt-6 max-w-3xl font-heading text-4xl tracking-[0.14em] text-pts-parchment sm:text-5xl">
            Discretion as a discipline
          </h1>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-pts-muted sm:text-base">
            A concierge relationship with PTS is intentionally limited—so availability, judgment, and follow-through
            remain absolute. We operate as an extension of your office, not a call center.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 sm:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.65, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="border border-pts-line bg-pts-black/30 p-8 backdrop-blur-md"
            >
              <p className="lux-heading text-[0.55rem] text-pts-gold">Signature</p>
              <h2 className="mt-5 font-heading text-xl tracking-[0.12em] text-pts-parchment">{item.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-pts-muted">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-pts-line bg-pts-black/35 py-20 sm:py-28">
        <div className="mx-auto max-w-[900px] px-6 text-center sm:px-10">
          <SectionReveal>
            <div data-reveal>
              <h2 className="font-heading text-3xl tracking-[0.14em] text-pts-parchment">Onboarding</h2>
              <p className="mt-6 text-sm leading-relaxed text-pts-muted sm:text-base">
                New relationships begin with a private consultation—objectives, sensitivities, and operating cadence.
                From there, a dedicated lead remains your constant signal line.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
}
