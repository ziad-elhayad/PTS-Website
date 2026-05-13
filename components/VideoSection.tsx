"use client";

import clsx from "clsx";

type VideoSectionProps = {
  poster: string;
  src?: string;
  className?: string;
  overlayClassName?: string;
};

export function VideoSection({
  poster,
  src,
  className,
  overlayClassName,
}: VideoSectionProps) {
  return (
    <div className={clsx("relative overflow-hidden", className)}>
      {src ? (
        <video
          className="absolute inset-0 h-full w-full scale-105 object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}
      <div
        className={clsx(
          "absolute inset-0 bg-gradient-to-b from-pts-black/55 via-pts-bg/35 to-pts-black/80",
          overlayClassName,
        )}
      />
      <div className="grain" />
    </div>
  );
}
