"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/SizedImage";
import { ArrowRight, ArrowUpRight, BadgeCheck, Building2, Sun, Zap } from "lucide-react";
import { useSite } from "@/context/SiteContext";

const serviceImages: Record<string, string> = {
  "panel-upgrade": "/media/optimized/service_panel_wide.webp",
  "ev-charging": "/media/optimized/service_ev_charger_wide.webp",
  "architectural-lighting": "/media/optimized/service_lighting_penthouse_wide.webp",
  "solar-battery": "/media/optimized/service_solar_wide.webp",
};

const serviceIcons = [Zap, Sun, Building2, BadgeCheck];

export default function NycServicesShowcase({
  onSelectService,
}: {
  onSelectService: (serviceName: string) => void;
}) {
  const { t, texts } = useSite();
  const services = texts.customServices?.length ? texts.customServices : t.servicesSection.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeService = services[activeIndex] ?? services[0];

  useEffect(() => {
    if (services.length < 2 || isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % services.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, services.length]);

  if (!activeService) return null;

  const Icon = serviceIcons[activeIndex % serviceIcons.length];

  return (
    <section
      id="services"
      data-industrial-reveal
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
      }}
      className="industrial-blueprint-stage relative isolate overflow-hidden border-y border-white/10 py-12 text-white sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden="true">
        <div className="absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-[#b38a27]/10 blur-3xl" />
        <div className="absolute -bottom-64 left-[18%] h-[32rem] w-[32rem] rounded-full bg-sky-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-5 border-b border-white/10 pb-6 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c75c] sm:text-xs">
              <span className="h-px w-8 bg-[#e6c75c]" />
              <span>{t.servicesSection.badge}</span>
            </div>
            <h2 className="text-balance text-3xl font-black uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
              {t.servicesSection.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.servicesSection.subtitle}
            </p>
          </div>
          <div className="hidden shrink-0 text-right font-mono text-[10px] uppercase tracking-widest text-slate-500 lg:block">
            <span className="block text-[#e6c75c]">WERB / NYC</span>
            <span>ENGINEERED SYSTEMS · 01—{String(services.length).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-12 lg:gap-5">
          <div className="industrial-service-list flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0" data-industrial-stagger>
            {services.map((service, index) => {
              const ItemIcon = serviceIcons[index % serviceIcons.length];
              const selected = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative min-w-[240px] overflow-hidden rounded-2xl border p-3.5 text-left transition-colors duration-300 lg:min-w-0 lg:p-4 ${
                    selected
                      ? "border-[#e6c75c]/65 bg-[#e6c75c]/[0.09] shadow-[0_14px_45px_-22px_rgba(230,201,93,0.45)]"
                      : "border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.07]"
                  }`}
                >
                  <span className="absolute bottom-0 left-0 top-0 w-1 origin-bottom scale-y-0 bg-[#e6c75c] transition-transform duration-300 group-hover:scale-y-100" style={{ transform: selected ? "scaleY(1)" : undefined }} />
                  <span className="flex items-start justify-between gap-4">
                    <span className="flex items-start gap-3">
                      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${selected ? "border-[#e6c75c]/40 bg-[#e6c75c]/10 text-[#f4dc79]" : "border-white/10 bg-black/20 text-slate-400"}`}>
                        <ItemIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">0{index + 1} / {service.badge}</span>
                        <span className="block text-sm font-bold text-white sm:text-base">{service.title}</span>
                      </span>
                    </span>
                    <ArrowUpRight className={`mt-1 h-4 w-4 shrink-0 transition-colors ${selected ? "text-[#e6c75c]" : "text-slate-600 group-hover:text-white"}`} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          <article key={activeService.id} className="industrial-showcase-panel relative overflow-hidden rounded-3xl border border-white/12 bg-[#080d16] shadow-[0_28px_90px_-48px_rgba(0,0,0,0.9)] lg:col-span-8">
            <div className="grid min-h-full lg:grid-cols-2">
              <div className="relative min-h-[220px] overflow-hidden sm:min-h-[300px] lg:min-h-[390px]">
                <Image
                  src={serviceImages[activeService.id] || "/media/optimized/service_panel_wide.webp"}
                  alt={activeService.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="industrial-showcase-image object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a11] via-[#060a11]/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#080d16]/80" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-[#f2dc85] backdrop-blur-md sm:left-6 sm:top-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {activeService.badge}
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-black/55 p-4 backdrop-blur-lg sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">NYC · FIELD OPERATIONS</div>
                  <div className="mt-1 text-sm font-semibold text-white">Licensed execution from planning through closeout.</div>
                </div>
              </div>

              <div className="flex flex-col justify-between p-4 sm:p-6 lg:p-7">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                    <span>Selected discipline</span>
                    <span className="text-[#e6c75c]">{String(activeIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                  </div>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-[#e6c75c]/30 bg-[#e6c75c]/10 text-[#f4dc79]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-balance text-xl font-black uppercase leading-tight text-white sm:text-2xl">{activeService.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeService.desc}</p>
                  {activeService.features?.length ? (
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {activeService.features.slice(0, 3).map((feature, index) => (
                        <li key={`${feature}-${index}`} className="flex items-start gap-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-400/10 text-emerald-300">
                            <span className="h-1 w-1 rounded-full bg-current" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.targetService || activeService.title)}
                    className="gold-gradient-btn inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-3 text-xs font-black uppercase tracking-wider text-[#171304]"
                  >
                    <span>{t.servicesSection.requestSchedule}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a href="/services" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-xs font-bold text-white transition-colors hover:border-[#e6c75c]/50 hover:text-[#f4dc79]">
                    Full technical scope <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
