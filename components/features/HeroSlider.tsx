"use client";

import React from "react";
import Image from "@/components/ui/SizedImage";
import { useSite } from "@/context/SiteContext";
import { HERO_SLIDES, HeroSlide, StatItem, DEFAULT_STATS } from "./hero/heroData";
import { useRail, StaticCounter } from "./hero/HeroControls";
import { HeroCardRail, RailControls } from "./hero/HeroDesktopRail";
import HeroNarrative from "./hero/HeroNarrative";
import HeroStatsStrip from "./hero/HeroStatsStrip";
import HeroMobilePills from "./hero/HeroMobilePills";

export { 
  HERO_SLIDES, 
  DEFAULT_STATS, 
  useRail, 
  StaticCounter,
  HeroCardRail, 
  RailControls,
  HeroNarrative,
  HeroStatsStrip,
  HeroMobilePills
};
export type { HeroSlide, StatItem } from "./hero/heroData";

export interface HeroSliderProps {
  onSelectService?: (serviceName: string) => void;
  isHomePage?: boolean;
  showStats?: boolean;
}

/** COMPONENTE PRINCIPAL HERO SLIDER (ESTILO VERMILION FULL-BLEED 100svh) */
export default function HeroSlider({
  onSelectService,
  isHomePage = false,
  showStats = false,
}: HeroSliderProps) {
  const { t, texts } = useSite();
  const rail = useRail(HERO_SLIDES.length);

  // Altura exacta: 100svh menos los 32px (h-8) de la marquesina superior
  const heroHeightClass = texts.marqueeEnabled
    ? "h-[calc(100svh-32px)] min-h-[calc(100svh-32px)] max-h-[calc(100svh-32px)] mt-8"
    : "h-[100svh] min-h-[100svh] max-h-[100svh] mt-0";

  return (
    <>
      <section data-static-hero className={`relative z-10 select-none overflow-hidden bg-black text-white ${heroHeightClass}`} aria-label="NYC Engineered Electrical Services">
      
      {/* 1. HERO MAIN VIEWPORT (Ocupa exactamente el 100% de la pantalla menos la marquesina, sin desbordarse ni 1px) */}
      <div className="relative isolate flex h-full w-full items-center justify-center overflow-hidden bg-black pt-14 pb-8 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14">
        
        {/* Background crossfade images (FULL BLEED COVER with responsive mobile 9:16 and desktop 16:9) */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((s, i) => (
            <React.Fragment key={s.id}>
              {/* Mobile Image (9:16) */}
              <div
                className={`sm:hidden absolute inset-0 ${
                  i === rail.active ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={s.mobileImageUrl || s.imageUrl}
                  alt={s.title}
                  fill
                  imageRatio="portrait"
                  priority={i === 0}
                  sizes="100vw"
                  className="hero-background-image object-cover object-center"
                />
              </div>

              {/* Desktop Image (16:9) */}
              <div
                className={`hidden sm:block absolute inset-0 ${
                  i === rail.active ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={s.imageUrl}
                  alt={s.title}
                  fill
                  imageRatio="wide"
                  priority={i === 0}
                  sizes="100vw"
                  className="hero-background-image object-cover object-center"
                />
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Dark text-safe area at left fades to a nearly clear image at right. */}
        <div className="hero-horizontal-veil absolute inset-0 z-10 hidden md:block" />
        <div className="hero-edge-veil absolute inset-0 z-10" />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-36 sm:pb-40 md:pb-32">
          {/* Columna Narrativa (Centrada en móvil, a la izquierda en escritorio) */}
          <HeroNarrative
            active={rail.active}
            onSelectService={onSelectService}
            isHomePage={isHomePage}
          />
        </div>

        {/* El selector queda abajo; las acciones e indicadores están junto al texto, antes de la barra. */}
        <div className="absolute inset-x-0 bottom-[104px] sm:bottom-[104px] md:bottom-8 lg:bottom-10 z-30 pointer-events-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-center md:justify-end">
            <div className="flex w-full items-center justify-center md:hidden">
              <HeroMobilePills active={rail.active} onSelect={rail.setActive} />
            </div>

            <div className="hidden md:flex max-w-[440px] flex-col items-end gap-3">
              <HeroCardRail
                items={HERO_SLIDES.map((s, idx) => ({
                  id: s.id,
                  title: t.slides[idx]?.title || s.title,
                  subtitle: t.slides[idx]?.subtitle || s.subtitle,
                  imageUrl: s.imageUrl,
                }))}
                active={rail.active}
                onSelect={rail.setActive}
                nextIntakeLabel={t.sliderMeta?.nextIntake || "NEXT INTAKE"}
              />
              <RailControls
                active={rail.active}
                total={HERO_SLIDES.length}
                onPrev={rail.prev}
                onNext={rail.next}
                label={t.sliderMeta?.disciplineLabel || "DISCIPLINE"}
              />
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* 2. STATS STRIP (Directamente debajo del Hero) */}
    {showStats && <HeroStatsStrip />}
  </>
  );
}
