"use client";

import { CinematicGallery } from "@/components/CinematicGallery";
import { galleryItems } from "@/lib/gallery";
import { PageTransition } from "@/components/animations/PageTransition";

export function ExperiencesPage() {
  return (
    <PageTransition>
      <section className="border-b border-pts-line px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1100px]">
          <p className="lux-heading text-[0.62rem] text-pts-gold">Experiences</p>
          <h1 className="mt-6 font-heading text-4xl tracking-[0.12em] text-pts-parchment sm:text-5xl">
            A gallery of composed moments
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-pts-muted sm:text-base">
            Imagery is representative of categories we produce—aviation, hospitality, incentives, and private
            evenings—always tailored to the client&apos;s brand language.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 sm:pb-32">
        <CinematicGallery items={galleryItems} />
      </section>
    </PageTransition>
  );
}
