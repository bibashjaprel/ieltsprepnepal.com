import Link from "next/link";
import type { RoadmapPhase } from "@/data/roadmap";
import { cn } from "@/lib/cn";

type IELTSRoadmapProps = {
  phases: RoadmapPhase[];
  className?: string;
};

export function IELTSRoadmap({ phases, className }: IELTSRoadmapProps) {
  return (
    <ol className={cn("relative space-y-0", className)}>
      {phases.map((phase, index) => (
        <li key={phase.id} className="relative flex gap-4 pb-12 last:pb-0 md:gap-8">
          {index < phases.length - 1 && (
            <span
              className="absolute left-[15px] top-10 bottom-0 w-px bg-gradient-to-b from-teal-300 to-slate-200 md:left-[19px]"
              aria-hidden
            />
          )}
          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white shadow-sm ring-4 ring-white md:h-10 md:w-10 md:text-base">
            {phase.step}
          </div>
          <article className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-900 md:text-xl">{phase.title}</h3>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {phase.durationLabel}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
              {phase.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {phase.focusAreas.map((f) => (
                <span
                  key={f}
                  className="rounded-lg border border-teal-100 bg-teal-50/80 px-2.5 py-1 text-xs font-medium text-teal-900"
                >
                  {f}
                </span>
              ))}
            </div>
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Checkpoints
              </h4>
              <ul className="mt-2 space-y-2 text-sm text-slate-700">
                {phase.checkpoints.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            {phase.resources && phase.resources.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {phase.resources.map((r) => (
                  <Link
                    key={r.href + r.label}
                    href={r.href}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-900"
                  >
                    {r.label} →
                  </Link>
                ))}
              </div>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
