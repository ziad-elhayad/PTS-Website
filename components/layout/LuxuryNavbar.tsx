"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { navItems, site } from "@/lib/site";
import { t, type DictionaryKey } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

export function LuxuryNavbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const lastScroll = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = document.documentElement.scrollTop;
      if (y > lastScroll.current && y > 120) setHidden(true);
      else setHidden(false);
      lastScroll.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-[90] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 sm:px-10">
        <Link href="/" className="group flex flex-col gap-1">
          <span className="lux-heading text-[0.62rem] text-pts-gold-2 transition-colors group-hover:text-pts-parchment sm:text-xs">
            {site.shortName}
          </span>
          <span className="text-[0.55rem] uppercase tracking-[0.42em] text-pts-muted">
            Private Travel Services
          </span>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "relative text-[0.68rem] uppercase tracking-[0.32em] transition-colors",
                  active ? "text-pts-parchment" : "text-pts-muted hover:text-pts-gold-2",
                )}
              >
                {t(locale, item.key as DictionaryKey)}
                {active ? (
                  <span className="absolute -bottom-2 left-0 h-px w-full bg-gradient-to-r from-pts-gold via-pts-gold-2 to-transparent" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex rounded-full border border-pts-line bg-pts-black/40 p-1 text-[0.62rem] uppercase tracking-[0.28em]">
            <button
              type="button"
              className={clsx(
                "rounded-full px-3 py-1 transition-colors",
                locale === "en" ? "bg-pts-gold/20 text-pts-parchment" : "text-pts-muted hover:text-pts-parchment",
              )}
              onClick={() => setLocale("en")}
            >
              {t(locale, "lang.en")}
            </button>
            <button
              type="button"
              className={clsx(
                "rounded-full px-3 py-1 transition-colors",
                locale === "ar" ? "bg-pts-gold/20 text-pts-parchment" : "text-pts-muted hover:text-pts-parchment",
              )}
              onClick={() => setLocale("ar")}
            >
              {t(locale, "lang.ar")}
            </button>
          </div>
          <Link
            href="/contact"
            className="lux-heading border border-pts-gold/40 bg-pts-gold/10 px-5 py-2 text-[0.62rem] text-pts-gold-2 transition hover:border-pts-gold hover:bg-pts-gold/20"
          >
            {t(locale, "cta.consult")}
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-pts-line bg-pts-black/40 text-[0.6rem] uppercase tracking-[0.3em] text-pts-parchment lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? t(locale, "nav.close") : t(locale, "nav.menu")}
        >
          {open ? "×" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-pts-line bg-pts-bg/95 px-6 py-8 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="lux-heading text-xs text-pts-parchment"
                >
                  {t(locale, item.key as DictionaryKey)}
                </Link>
              ))}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  className={clsx(
                    "flex-1 border py-2 text-[0.65rem] uppercase tracking-[0.28em]",
                    locale === "en" ? "border-pts-gold text-pts-parchment" : "border-pts-line text-pts-muted",
                  )}
                  onClick={() => setLocale("en")}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={clsx(
                    "flex-1 border py-2 text-[0.65rem] uppercase tracking-[0.28em]",
                    locale === "ar" ? "border-pts-gold text-pts-parchment" : "border-pts-line text-pts-muted",
                  )}
                  onClick={() => setLocale("ar")}
                >
                  AR
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
