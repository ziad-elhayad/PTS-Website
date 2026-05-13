"use client";

import { SectionReveal } from "@/components/animations/SectionReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site } from "@/lib/site";
import { t } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

export function LuxuryCtaSection() {
  const { locale } = useLocale();

  return (
    <section className="border-t border-pts-line bg-gradient-to-b from-pts-black/40 via-pts-bg to-pts-black/70 py-24 sm:py-32">
      <div className="mx-auto max-w-[1100px] px-6 text-center sm:px-10">
        <SectionReveal>
          <div data-reveal>
            <p className="lux-heading text-[0.6rem] text-pts-gold">PTS</p>
            <h2 className="mt-8 font-heading text-3xl tracking-[0.16em] text-pts-parchment sm:text-4xl">
              {t(locale, "lux.cta.title")}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-pts-muted sm:text-base">
              {t(locale, "lux.cta.body")}
            </p>
          </div>
          <div
            data-reveal
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton href="/contact">{t(locale, "cta.begin")}</MagneticButton>
            <MagneticButton href="/contact" className="border-white/15 bg-transparent text-pts-parchment">
              {t(locale, "cta.consult")}
            </MagneticButton>
            <MagneticButton href={site.whatsapp} className="border-pts-gold/30 bg-pts-gold/5">
              {t(locale, "cta.whatsapp")}
            </MagneticButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
