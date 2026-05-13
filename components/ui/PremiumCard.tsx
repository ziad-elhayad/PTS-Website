"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import type { ReactNode } from "react";

type PremiumCardProps = {
  title: string;
  description: string;
  kicker?: string;
  className?: string;
  footer?: ReactNode;
};

export function PremiumCard({
  title,
  description,
  kicker,
  className,
  footer,
}: PremiumCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden border border-pts-line bg-pts-black/35 p-8 shadow-[var(--shadow-lux)] backdrop-blur-md",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-pts-gold/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {kicker ? (
        <p className="lux-heading relative text-[0.58rem] text-pts-gold">{kicker}</p>
      ) : null}
      <h3 className="relative mt-5 font-heading text-xl tracking-[0.12em] text-pts-parchment">
        {title}
      </h3>
      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-pts-muted">
        {description}
      </p>
      {footer ? <div className="relative mt-8">{footer}</div> : null}
    </motion.article>
  );
}
