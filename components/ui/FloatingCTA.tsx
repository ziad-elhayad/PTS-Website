"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { t } from "@/lib/dictionary";

export function FloatingScrollIndicator() {
  const { locale } = useLocale();
  const { scrollYProgress } = useScroll();
  const height = useTransform(scrollYProgress, [0, 0.12], ["12%", "100%"]);

  return (
    <div className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 text-[0.58rem] uppercase tracking-[0.42em] text-pts-muted">
      <span className="rotate-0">{t(locale, "scroll")}</span>
      <div className="relative h-24 w-px overflow-hidden bg-pts-line">
        <motion.span
          style={{ height }}
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-pts-gold via-pts-gold-2 to-transparent"
        />
      </div>
    </div>
  );
}
