import Link from "next/link";

/**
 * Homepage paid partner / institute promotion slot (dummy content).
 * Replace copy, logo image, and target URL when a sponsor is booked.
 */
export function PromoBanner() {
  return (
    <aside
      className="border-b border-amber-200/90 bg-gradient-to-r from-amber-50 via-white to-amber-50/80"
      aria-label="Sponsored partner promotion"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-amber-900/70">
            Sponsored
          </p>
          <Link
            href="/contact"
            className="text-[10px] font-semibold text-slate-500 underline-offset-2 hover:text-teal-700 hover:underline"
          >
            Reserve this space
          </Link>
        </div>

        <div className="mt-3 flex min-h-[5.5rem] flex-col gap-4 rounded-xl border-2 border-dashed border-amber-300/90 bg-white/90 p-4 shadow-sm sm:min-h-0 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            {/* Logo / creative slot — swap for sponsor Image or HTML5 banner */}
            <div
              className="flex h-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 px-6 text-center text-xs font-medium leading-snug text-slate-500 sm:h-16 sm:w-48"
              role="img"
              aria-label="Sponsor logo placeholder"
            >
              Logo / 728×90 creative
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-slate-900">
                Partner IELTS institute — headline (paid)
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Dummy banner: add institute name, offer, and tracking URL for sponsored
                placements.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 sm:pl-4">
            <span className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-400">
              CTA →
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
