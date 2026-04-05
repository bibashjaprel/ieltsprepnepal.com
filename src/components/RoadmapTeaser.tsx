import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";

const milestones = [
  {
    title: "Weeks 1–3",
    text: "Diagnostic, task familiarity, and vocabulary systems.",
  },
  {
    title: "Weeks 4–7",
    text: "Skill blocks: receptive accuracy, then productive structure.",
  },
  {
    title: "Weeks 8+",
    text: "Full mocks, error logs, and exam-week performance routines.",
  },
];

export function RoadmapTeaser() {
  return (
    <section
      className="border-b border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-900 py-16 text-white"
      aria-labelledby="roadmap-teaser-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">
              Free guide
            </p>
            <h2
              id="roadmap-teaser-heading"
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Your IELTS study roadmap
            </h2>
            <p className="mt-3 text-lg text-slate-300">
              Follow a phased plan used in professional{" "}
              <span className="font-semibold text-white">IELTS preparation in Nepal</span>
              —from first diagnostic to exam week—so you always know what to do next.
            </p>
          </div>
          <Button
            href="/roadmap"
            variant="outline"
            className="shrink-0 border-teal-400/60 bg-white/10 text-white hover:bg-white/15"
          >
            Open full roadmap
          </Button>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {milestones.map((m) => (
            <Card
              key={m.title}
              className="border-white/10 bg-white/5 p-5 text-white backdrop-blur-sm"
            >
              <h3 className="text-sm font-bold text-teal-200">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.text}</p>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-400">
          Prefer a coach-led path?{" "}
          <Link href="/courses" className="font-semibold text-teal-300 underline-offset-2 hover:underline">
            Browse courses
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-teal-300 underline-offset-2 hover:underline">
            message us
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
