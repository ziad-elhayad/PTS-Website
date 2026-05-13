"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "pts-loader-seen";

export function LoaderScreen() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) {
      setVisible(false);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const bar = root.querySelector<HTMLElement>("[data-loader-bar]");
    const label = root.querySelector<HTMLElement>("[data-loader-label]");

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
      },
    });

    tl.fromTo(
      label,
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.6 },
    )
      .to(bar, { scaleX: 1, duration: 1.05 }, "-=0.35")
      .to(root, { autoAlpha: 0, duration: 0.55 }, "+=0.12");

    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-[200] flex flex-col items-center justify-center bg-pts-black"
      aria-hidden
    >
      <div
        data-loader-label
        className="lux-heading text-center text-[0.65rem] text-pts-gold-2 sm:text-xs"
        style={{ letterSpacing: "0.55em" }}
      >
        PTS
      </div>
      <p className="mt-6 max-w-xs text-center text-[0.7rem] uppercase tracking-[0.35em] text-pts-muted">
        Private Travel Services
      </p>
      <div className="pointer-events-none absolute bottom-14 left-10 right-10 sm:left-16 sm:right-16">
        <div className="h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-pts-gold to-transparent opacity-80" data-loader-bar />
      </div>
    </div>
  );
}
