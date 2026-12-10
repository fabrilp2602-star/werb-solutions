"use client";

import React, { useState, useEffect } from "react";
import Image from "@/components/ui/SizedImage";
import Link from "next/link";
import Marquee from "@/components/navigation/Marquee";
import Header from "@/components/navigation/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/navigation/MobileActionBar";
import NycLeadWizard from "@/components/features/NycLeadWizard";
import HeroSlider from "@/components/features/HeroSlider";
import NycServicesShowcase from "@/components/features/NycServicesShowcase";
import NycCoverageNetwork from "@/components/features/NycCoverageNetwork";
import NycEngineeringProcess from "@/components/features/NycEngineeringProcess";
import { 
  ShieldCheck, 
  Building, 
  FileCheck2, 
  ArrowRight,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";

export default function Home() {
  const { texts, t } = useSite();
  const [selectedService, setSelectedService] = useState<string>("200A Smart Electrical Panel Upgrade");

  // Read URL query parameter if present (e.g. ?service=Level-2+EV+Charger...)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const srvParam = params.get("service");
      if (srvParam) {
        setSelectedService(srvParam);
        if (window.location.hash === "#nyc-lead-wizard") {
          setTimeout(() => {
            document.getElementById("nyc-lead-wizard")?.scrollIntoView({ behavior: "smooth" });
          }, 300);
        }
      }
    }
  }, []);

  const handleSelectService = (targetService: string) => {
    setSelectedService(targetService);
    const el = document.getElementById("nyc-lead-wizard");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="industrial-home relative min-h-screen bg-[#f8fafc] dark:bg-[#050810] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Dynamic Marquee */}
      <Marquee />

      {/* Main Luxury Header */}
      <Header />

      {/* Persistent iOS Mobile Action Bar */}
      <MobileActionBar />

      {/* LUXURY HERO SLIDER */}
      <HeroSlider
        isHomePage={true}
        onSelectService={handleSelectService}
      />

      <NycServicesShowcase onSelectService={handleSelectService} />

      <NycCoverageNetwork />

      {/* DOB & INSURANCES SECTION */}
      <section id="compliance" data-industrial-reveal className="relative z-10 border-t border-slate-200 dark:border-white/10 bg-slate-100/60 dark:bg-[#070b14]/80 py-20 backdrop-blur-xl scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#b88c22] dark:text-[#e6b93e]">
              {t.complianceSection.badge}
            </span>
            <h2 className="mt-1 text-3xl sm:text-4xl font-serif font-bold uppercase text-slate-900 dark:text-white">
              {t.complianceSection.title}
            </h2>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              {t.complianceSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="apple-glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6b93e]/15 border border-[#e6b93e]/30 text-[#e6b93e] mb-4 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-tight">
                {t.complianceSection.cards.dobTitle}
              </h3>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.complianceSection.cards.dobDesc}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/40 dark:border-white/10 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                {t.complianceSection.cards.dobStatus}: {texts.licenseNumber}
              </div>
            </div>

            <div className="apple-glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <FileCheck2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-tight">
                {texts.coiAmount} {t.complianceSection.cards.coiTitle}
              </h3>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.complianceSection.cards.coiDesc}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/40 dark:border-white/10 text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold">
                {t.complianceSection.cards.coiStatus}
              </div>
            </div>

            <div className="apple-glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <Building className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-tight">
                {t.complianceSection.cards.laborTitle}
              </h3>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.complianceSection.cards.laborDesc}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/40 dark:border-white/10 text-[11px] font-mono text-amber-600 dark:text-amber-400 font-bold">
                {t.complianceSection.cards.laborStatus}
              </div>
            </div>
          </div>
        </div>
      </section>

      <NycEngineeringProcess />

      {/* EDITORIAL COMPANY STORY */}
      <section id="about" data-industrial-reveal className="relative isolate overflow-hidden border-t border-white/10 py-20 text-white sm:py-28 lg:py-32 scroll-mt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/media/optimized/hero_penthouse_skyline.webp"
            alt="New York Penthouse Skyline"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(4,8,15,.94)_0%,rgba(4,8,15,.82)_48%,rgba(4,8,15,.3)_100%)]" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#050810]/30 via-transparent to-[#050810]/70" />

        <div className="relative z-20 mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="mb-3 inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2dc85] sm:text-xs">
              <span className="h-px w-8 bg-[#e6c75c]" />
              {t.aboutSection.badge}
            </span>
            <h2 className="max-w-3xl text-balance text-3xl font-black uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
              {t.aboutSection.title || texts.aboutTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {t.aboutSection.text || texts.aboutText}
            </p>
            <div className="mt-8">
            <Link
              href="/services"
              className="gold-gradient-btn inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-xs font-black uppercase tracking-wider text-[#171304] shadow-xl"
            >
              <span>{t.aboutSection.exploreBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5" data-industrial-stagger>
            <div className="spotlight-surface rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-lg sm:p-5">
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">NYC DOB</span>
              <span className="mt-2 block text-2xl font-black text-white sm:text-3xl">Class-A</span>
              <span className="mt-1 block text-[11px] text-slate-300">Master Electrician</span>
            </div>
            <div className="spotlight-surface rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-lg sm:p-5">
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">Commercial COI</span>
              <span className="mt-2 block text-2xl font-black text-[#f2dc85] sm:text-3xl">$2M</span>
              <span className="mt-1 block text-[11px] text-slate-300">Active coverage</span>
            </div>
            <div className="col-span-2 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#080d16]/80 p-4 backdrop-blur-lg sm:p-5">
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-widest text-[#f2dc85]">One point of accountability</span>
                <span className="mt-1 block text-sm font-bold text-white sm:text-base">Field work · filings · sign-off</span>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#e6c75c]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED CLIENT REVIEWS */}
      <section data-industrial-reveal className="relative z-10 border-t border-slate-200 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#090e17]/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#966b08] dark:text-[#e6b93e]">
              {t.reviewsSection.badge}
            </span>
            <h2 className="mt-1 text-3xl sm:text-4xl font-serif font-bold uppercase text-slate-900 dark:text-white">
              {t.reviewsSection.title}
            </h2>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              {t.reviewsSection.subtitle}
            </p>
          </div>

          {/* Trust Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 text-center">
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#050810] p-4 shadow-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-[#966b08] dark:text-[#e6b93e]">{t.reviewsSection.stats.passRate}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{t.reviewsSection.stats.passRateLabel}</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#050810] p-4 shadow-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-[#966b08] dark:text-[#e6b93e]">{t.reviewsSection.stats.coned}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{t.reviewsSection.stats.conedLabel}</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#050810] p-4 shadow-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-[#966b08] dark:text-[#e6b93e]">{t.reviewsSection.stats.dispatch}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{t.reviewsSection.stats.dispatchLabel}</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#050810] p-4 shadow-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-[#966b08] dark:text-[#e6b93e]">{t.reviewsSection.stats.fees}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{t.reviewsSection.stats.feesLabel}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.reviewsSection.reviews.map((rev, rIdx) => (
              <div key={rIdx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {"★".repeat(5)}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 dark:text-white">{rev.author}</span>
                  <span className="text-slate-400">{t.reviewsSection.verifiedClient}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE WIZARD */}
      <section id="nyc-lead-wizard" data-industrial-reveal className="relative z-10 border-t border-slate-200 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#050810] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#b88c22] dark:text-[#e6b93e]">
              {t.leadWizard.badge}
            </span>
            <h2 className="mt-1 text-2xl sm:text-4xl font-serif font-bold uppercase text-slate-900 dark:text-white whitespace-pre-line max-w-2xl mx-auto break-words">
              {t.leadWizard.title}
            </h2>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              {t.leadWizard.subtitle}
            </p>
          </div>

          <NycLeadWizard 
            selectedService={selectedService} 
            onClearService={() => setSelectedService("")} 
          />
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
