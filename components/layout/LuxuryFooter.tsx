"use client";

import Link from "next/link";
import { navItems, site } from "@/lib/site";
import { t, type DictionaryKey } from "@/lib/dictionary";
import { useLocale } from "@/contexts/LocaleContext";

export function LuxuryFooter() {
  const { locale, setLocale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-pts-line bg-gradient-to-b from-transparent to-pts-black/60">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="lux-heading text-[0.62rem] text-pts-gold-2">{site.shortName}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-pts-muted">
            {site.description}
          </p>
          <p className="mt-6 text-[0.65rem] uppercase tracking-[0.32em] text-pts-parchment/80">
            {site.city}
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="lux-heading mb-4 text-[0.6rem] text-pts-gold">Explore</p>
            <ul className="space-y-3 text-sm text-pts-muted">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:text-pts-gold-2"
                  >
                    {t(locale, item.key as DictionaryKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="lux-heading mb-4 text-[0.6rem] text-pts-gold">Connect</p>
            <ul className="space-y-3 text-sm text-pts-muted">
              <li>
                <a href={`mailto:${site.email}`} className="transition hover:text-pts-gold-2">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.whatsapp} className="transition hover:text-pts-gold-2">
                  {t(locale, "cta.whatsapp")}
                </a>
              </li>
              <li>
                <a href={site.social.linkedin} className="transition hover:text-pts-gold-2">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.social.instagram} className="transition hover:text-pts-gold-2">
                  Instagram
                </a>
              </li>
            </ul>
            <div className="mt-8 flex gap-2 text-[0.6rem] uppercase tracking-[0.28em]">
              <button
                type="button"
                className={`rounded-full border px-3 py-1 ${locale === "en" ? "border-pts-gold text-pts-parchment" : "border-pts-line text-pts-muted"}`}
                onClick={() => setLocale("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={`rounded-full border px-3 py-1 ${locale === "ar" ? "border-pts-gold text-pts-parchment" : "border-pts-line text-pts-muted"}`}
                onClick={() => setLocale("ar")}
              >
                AR
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-pts-line/60">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-8 text-[0.62rem] uppercase tracking-[0.28em] text-pts-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>
            © {year} {site.shortName}. {t(locale, "footer.rights")}
          </p>
          <div className="flex gap-6">
            <span className="cursor-default opacity-60">{t(locale, "footer.privacy")}</span>
            <span className="cursor-default opacity-60">{t(locale, "footer.terms")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
