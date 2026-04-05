import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-teal-50/80 to-white"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(13,148,136,0.12),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-800">
            IELTS coaching Nepal · Kathmandu &amp; online
          </p>
          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
          >
            Get Your Target Band Score with AI-Powered Instant Feedback.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
            Build real exam skills with structured IELTS classes, weekly mock tests,
            and feedback that maps to band descriptors—so you improve faster with
            focused IELTS preparation in Kathmandu or from anywhere in Nepal.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/courses" variant="primary" className="px-6 py-3 text-base">
              Enroll in a course
            </Button>
            <Button href="/mock-tests" variant="secondary" className="px-6 py-3 text-base">
              Try mock tests
            </Button>
            <Button href="/contact" variant="outline" className="px-6 py-3 text-base">
              Contact us
            </Button>
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Focus
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                Band-descriptor coaching
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Format
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                In-person &amp; online
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Practice
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                Full mock tests
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
