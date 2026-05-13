"use client";

import Image from "next/image";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  intensity?: number;
};

export function ParallaxImage({
  src,
  alt,
  className,
  priority,
  intensity = 12,
}: ParallaxImageProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = wrap.current;
      const target = img.current;
      if (!container || !target) return;
      gsap.fromTo(
        target,
        { yPercent: -intensity },
        {
          yPercent: intensity,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: wrap, dependencies: [intensity] },
  );

  return (
    <div ref={wrap} className={clsx("relative overflow-hidden", className)}>
      <div ref={img} className="relative h-[115%] w-full -translate-y-[7.5%]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
