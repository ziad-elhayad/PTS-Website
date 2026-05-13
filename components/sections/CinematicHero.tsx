"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { VideoSection } from "@/components/VideoSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FloatingScrollIndicator } from "@/components/ui/FloatingCTA";
import { site } from "@/lib/site";
import { t } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

const poster =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b30e?auto=format&fit=crop&w=2000&q=80";
const videoSrc =
  "https://videos.pexels.com/video-files/1448735/1448735-uhd_2560_1440_25fps.mp4";

export function CinematicHero() {
  const { locale } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative h-[min(100svh,920px)] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <VideoSection poster={poster} src={videoSrc} className="h-full w-full" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 pt-32 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-[1400px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lux-heading text-[0.62rem] text-pts-gold-2 sm:text-xs"
          >
            {t(locale, "hero.kicker")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl font-heading text-4xl leading-[1.05] tracking-[0.08em] text-pts-parchment sm:text-5xl lg:text-6xl"
          >
            {t(locale, "hero.tagline")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-sm leading-relaxed text-pts-muted"
          >
            {site.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton href="/contact">{t(locale, "cta.begin")}</MagneticButton>
            <MagneticButton href={site.whatsapp} className="border-white/20 bg-transparent text-pts-parchment">
              {t(locale, "cta.whatsapp")}
            </MagneticButton>
          </motion.div>
        </div>
        <FloatingScrollIndicator />
      </motion.div>
    </section>
  );
}
