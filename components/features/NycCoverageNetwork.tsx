"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export default function NycCoverageNetwork() {
  const { t } = useSite();
  const boroughs = t.boroughsSection.items;

  return (
    <section id="boroughs" data-industrial-reveal className="relative overflow-hidden bg-[#eef2f3] py-20 text-[#101b26] sm:py-28 lg:py-32">
      <div className="industrial-coverage-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 border-b border-[#10254b]/15 pb-8 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c6d1b] sm:text-xs">
              <span className="h-px w-8 bg-[#b79f53]" />
              {t.boroughsSection.badge}
            </div>
            <h2 className="text-balance text-3xl font-black uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
              {t.boroughsSection.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{t.boroughsSection.subtitle}</p>
          </div>
          <div className="shrink-0 border-l-2 border-[#b79f53] pl-4 font-mono text-[10px] uppercase tracking-widest text-slate-500">
            <span className="block text-[#10254b]">Dispatch network</span>
            <span>Manhattan · Brooklyn · Queens · Bronx · Staten Island</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative min-h-[260px] overflow-hidden rounded-3xl border border-[#10254b]/15 bg-[#0b1826] p-6 text-white shadow-[0_26px_70px_-38px_rgba(8,21,37,0.55)] sm:min-h-[340px] sm:p-8 lg:col-span-5">
            <div className="absolute inset-0 opacity-45" aria-hidden="true">
              <svg viewBox="0 0 520 360" className="h-full w-full" fill="none" preserveAspectRatio="xMidYMid slice">
                <path d="M16 283 124 223l57 24 64-80 70 22 46-92 142 38M-8 132l108-25 62 49 81-65 68 28 70-74 157 23M74 360l91-88 63 4 75-72 67 8 80-77 86 11" stroke="rgba(174,194,209,.42)" strokeWidth="1.2" strokeDasharray="4 7" />
                <path d="M66 292 143 249l60 22 76-87 89 16 58-102 39 6" stroke="rgba(230,201,93,.8)" strokeWidth="2" />
                <circle cx="66" cy="292" r="5" fill="#e6c95d" /><circle cx="143" cy="249" r="4" fill="#e6c95d" /><circle cx="203" cy="271" r="4" fill="#e6c95d" /><circle cx="279" cy="184" r="5" fill="#e6c95d" /><circle cx="368" cy="200" r="4" fill="#e6c95d" /><circle cx="426" cy="98" r="5" fill="#e6c95d" />
                <circle cx="66" cy="292" r="15" stroke="rgba(230,201,93,.35)" /><circle cx="279" cy="184" r="15" stroke="rgba(230,201,93,.35)" /><circle cx="426" cy="98" r="15" stroke="rgba(230,201,93,.35)" />
              </svg>
            </div>
            <div className="relative flex h-full min-h-[210px] flex-col justify-between sm:min-h-[280px]">
              <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400 sm:text-[10px]">
                <span>WERB / NYC FIELD MAP</span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">24/7 dispatch</span>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-2 text-[#f2dc85]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-widest">Local coordination</span>
                </div>
                <p className="max-w-sm text-2xl font-black uppercase leading-tight sm:text-3xl">Five boroughs.<br />One licensed team.</p>
                <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-300 sm:text-sm">A service network for residential buildings, co-ops, commercial properties, and construction teams.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7" data-industrial-stagger>
            {boroughs.map((borough, index) => (
              <article key={borough.name} className="spotlight-surface group relative flex min-h-[178px] flex-col justify-between overflow-hidden rounded-2xl border border-[#10254b]/10 bg-white/85 p-5 shadow-[0_12px_35px_-28px_rgba(8,21,37,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b79f53]/60 hover:shadow-xl sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#9a7a28]">Sector 0{index + 1}</span>
                    <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-[#101b26] sm:text-2xl">{borough.name}</h3>
                    <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wide text-[#8c6d1b]">{borough.subtitle}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#b79f53] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">{borough.neighborhoods}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-3 text-[10px]">
                  <span className="text-slate-500">{t.boroughsSection.inspectionsLabel}</span>
                  <span className="font-mono font-bold text-emerald-700">{borough.dispatchTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
