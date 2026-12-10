import { ArrowUpRight, BadgeCheck, ClipboardList, FileCheck2, HardHat } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Define the scope",
    body: "Align the building, service need, and site conditions before work begins.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Coordinate compliance",
    body: "Prepare the DOB NOW™ filings and insurance documentation required for the job.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "Execute in the field",
    body: "A licensed Master Electrician coordinates the electrical work and dispatch.",
    icon: HardHat,
  },
  {
    number: "04",
    title: "Verify and close out",
    body: "Complete required checks, documentation, and direct sign-off coordination.",
    icon: BadgeCheck,
  },
];

export default function NycEngineeringProcess() {
  return (
    <section data-industrial-reveal className="relative isolate overflow-hidden border-y border-white/10 bg-[#060a12] py-20 text-white sm:py-28 lg:py-32">
      <div className="industrial-process-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <div className="mb-4 flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c75c] sm:text-xs">
            <span className="h-px w-8 bg-[#e6c75c]" />
            Project protocol / 04 stages
          </div>
          <h2 className="text-balance text-3xl font-black uppercase leading-[1.04] tracking-tight sm:text-5xl">
            Every system. Properly closed.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Electrical work in New York takes more than installation. WERB brings field execution, filings, and sign-off coordination into one accountable scope.
          </p>
          <a href="/services" className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-[#e6c75c]/50 pb-2 text-sm font-bold text-[#f2dc85] transition-colors hover:border-[#f2dc85] hover:text-white">
            Explore licensed services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="mt-12 hidden border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-widest text-slate-500 lg:block">
            <span className="text-[#e6c75c]">Class-A authority</span> · NYC DOB
          </div>
        </div>

        <div className="relative lg:col-span-8">
          <div className="industrial-process-line absolute bottom-8 left-[19px] top-8 w-px origin-top bg-gradient-to-b from-[#e6c75c] via-sky-300/50 to-transparent sm:left-[27px]" aria-hidden="true" />
          <ol className="space-y-3" data-industrial-stagger>
            {steps.map(({ number, title, body, icon: Icon }) => (
              <li key={number} className="group relative grid grid-cols-[40px_1fr] items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-colors duration-300 hover:border-[#e6c75c]/35 hover:bg-white/[0.055] sm:grid-cols-[56px_1fr] sm:gap-6 sm:p-6">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-[#e6c75c]/30 bg-[#0a101b] text-[#f2dc85] sm:h-14 sm:w-14">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e6c75c]">Stage {number}</span>
                    <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">{title}</h3>
                    <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">{body}</p>
                  </div>
                  <span className="hidden pt-2 font-mono text-[10px] text-slate-600 sm:block">WERB / NYC</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
