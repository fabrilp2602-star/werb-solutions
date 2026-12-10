"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { HERO_SLIDES, HeroSlide } from "./heroData";

interface HeroNarrativeProps {
  active: number;
  onSelectService?: (serviceName: string) => void;
  isHomePage?: boolean;
}

export default function HeroNarrative({
  active,
  onSelectService,
  isHomePage = false,
}: HeroNarrativeProps) {
  const { t, locale } = useSite();
  const isRu = locale === "ru";
  const slide = HERO_SLIDES[active];
  const activeTranslatedSlide = t.slides[active] || slide;

  return (
    <div className="lg:col-span-7 flex flex-col items-center md:items-start text-center md:text-left max-w-xl w-full">
      {/* Dynamic Content Display */}
      <div className="w-full flex flex-col justify-center items-center md:items-start">
        {active === 0 ? (
          <div key="welcome-slide" className="space-y-3.5 flex flex-col items-center md:items-start max-w-xl">
            {/* Top Badge */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#e2c97d]/40 bg-black/60 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#ece8a6] backdrop-blur-md shadow-md">
              <Sparkles size={14} className="shrink-0 text-[#e2c97d]" />
              <span>{t.heroWelcome.badge}</span>
            </div>

            {/* Canonical Master H1 for SEO */}
            <h1
              className={`font-sans font-black tracking-tight text-white leading-[1.12] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] break-words [hyphens:auto] [overflow-wrap:anywhere] ${
                isRu ? "text-2xl sm:text-3xl lg:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl"
              }`}
            >
              {t.heroWelcome.h1}
            </h1>

            {/* Who We Are Description */}
            <p
              className={`text-slate-100 leading-relaxed max-w-lg font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] line-clamp-3 sm:line-clamp-none break-words ${
                isRu ? "text-xs sm:text-sm" : "text-sm sm:text-base"
              }`}
            >
              {t.heroWelcome.description}
            </p>

          </div>
        ) : (
          <div key={`slide-${slide.id}`} className="space-y-3.5 flex flex-col items-center md:items-start max-w-xl">
            {/* Discipline Tag */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#e2c97d]/40 bg-black/60 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#ece8a6] backdrop-blur-md shadow-md">
              <Sparkles size={14} className="shrink-0 text-[#e2c97d]" />
              <span>{activeTranslatedSlide.badge}</span>
            </div>

            {/* Dynamic H1 tailored for each service scope */}
            <h1
              className={`font-sans font-black tracking-tight text-white leading-[1.12] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] break-words [hyphens:auto] [overflow-wrap:anywhere] ${
                isRu ? "text-2xl sm:text-3xl lg:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl"
              }`}
            >
              {activeTranslatedSlide.h1}
            </h1>

            {/* Subtitle / Focus */}
            <p
              className={`font-bold text-[#e2c97d] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] break-words ${
                isRu ? "text-xs sm:text-base" : "text-sm sm:text-lg"
              }`}
            >
              {activeTranslatedSlide.subtitle}
            </p>

            {/* Detailed Service Narrative */}
            <p
              className={`max-w-lg leading-relaxed text-slate-100 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] line-clamp-3 sm:line-clamp-none break-words ${
                isRu ? "text-xs sm:text-sm" : "text-sm sm:text-base"
              }`}
            >
              {activeTranslatedSlide.description}
            </p>

          </div>
        )}
      </div>

      <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-2.5 md:justify-start">
        <a
          href={isHomePage ? "#nyc-lead-wizard" : slide.ctaPrimary.href}
          onClick={() => onSelectService?.(slide.title)}
          className="gold-gradient-btn inline-flex h-11 min-w-40 items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold uppercase tracking-wider text-[#1a1608] shadow-[0_0_20px_rgba(210,142,27,0.35)] hover:brightness-110"
        >
          <span>{t.heroActions?.schedule || "Agendar"}</span>
          <ArrowRight size={15} className="shrink-0" />
        </a>
        <a
          href={isHomePage ? `/services#${slide.serviceId}` : slide.ctaSecondary.href}
          className="inline-flex h-11 min-w-40 items-center justify-center gap-2 rounded-xl border border-white/25 bg-black/60 px-4 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-md hover:bg-white/20"
        >
          <Layers size={15} className="shrink-0" />
          <span>{t.heroActions?.catalog || "Catálogo"}</span>
        </a>
      </div>

      {active === 0 ? (
        <div className="mt-3 hidden max-w-xl flex-wrap items-center justify-center gap-2 text-xs font-mono text-[#ece8a6] sm:flex md:justify-start">
          <span className="rounded-lg border border-[#e2c97d]/25 bg-black/60 px-3 py-1.5 font-semibold backdrop-blur-md">{t.heroWelcome.trustSignals.heavyUp}</span>
          <span className="rounded-lg border border-[#e2c97d]/25 bg-black/60 px-3 py-1.5 font-semibold backdrop-blur-md">{t.heroWelcome.trustSignals.coi}</span>
          <span className="rounded-lg border border-[#e2c97d]/25 bg-black/60 px-3 py-1.5 font-semibold backdrop-blur-md">{t.heroWelcome.trustSignals.dob}</span>
        </div>
      ) : (
        <ul className="mt-3 hidden flex-wrap justify-center gap-2 sm:flex md:justify-start">
          {activeTranslatedSlide.tags.map((tag) => (
            <li key={tag} className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <CheckCircle2 size={13} className="text-[#e2c97d]" />
              <span>{tag}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
