"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import clsx from "clsx";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.35 });
  const transform = useMotionTemplate`translate3d(${springX}px, ${springY}px, 0)`;

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.12);
    y.set(relY * 0.12);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const shared = (
    <motion.span
      style={{ transform }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 border border-pts-gold/45 bg-pts-gold/10 px-6 py-3 text-[0.68rem] uppercase tracking-[0.32em] text-pts-gold-2 transition-colors hover:border-pts-gold hover:bg-pts-gold/20",
        className,
      )}
    >
      {children}
    </motion.span>
  );

  if (href?.startsWith("/")) {
    return (
      <Link href={href} className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave}>
        {shared}
      </Link>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className="inline-block"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {shared}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className="inline-block"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {shared}
    </motion.button>
  );
}
