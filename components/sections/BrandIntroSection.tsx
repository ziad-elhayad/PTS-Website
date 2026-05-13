"use client";

import { SectionReveal } from "@/components/animations/SectionReveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { t } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

const image =
  "https://images.unsplash.com/photo-1566073771259-6a850e2948e0?auto=format&fit=crop&w=1600&q=80";

export function BrandIntroSection() {
  const { locale } = useLocale();

  return (
    <section className="relative border-t border-pts-line bg-pts-black/30 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20">
        <SectionReveal>
          <div data-reveal>
            <p className="lux-heading text-[0.6rem] text-pts-gold">PTS</p>
            <h2 className="mt-6 font-heading text-3xl tracking-[0.12em] text-pts-parchment sm:text-4xl">
              {t(locale, "brand.title")}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-pts-muted sm:text-base">
              {t(locale, "brand.body")}
            </p>
          </div>
          <div data-reveal className="mt-10 h-px w-32 bg-gradient-to-r from-pts-gold to-transparent" />
        </SectionReveal>

        <div className="relative min-h-[420px] overflow-hidden border border-pts-line shadow-[var(--shadow-lux)]">
          <ParallaxImage src={image} alt="Luxury hospitality suite" className="min-h-[420px]" />
        </div>
      </div>
    </section>
  );
}
